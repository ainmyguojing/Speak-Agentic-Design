"""Export this Claude Code session transcript into a readable HTML page.
Usage: python3 -I export_chat.py <session.jsonl> <out_dir>
Writes <out_dir>/chat-history.html and <out_dir>/chat-history-images/*.png
"""
import json, sys, os, re, base64, html, datetime

src, out = sys.argv[1], sys.argv[2]
imgdir = os.path.join(out, 'chat-history-images'); os.makedirs(imgdir, exist_ok=True)

def clean_user(t):
    t = re.sub(r'<system-reminder>.*?</system-reminder>', '', t, flags=re.S)
    t = re.sub(r'<ide_[a-z_]+>.*?</ide_[a-z_]+>', '', t, flags=re.S)
    t = re.sub(r'\[Image: source: [^\]]*\]', '', t)
    return t.strip()

def split_paste(t):
    """Return (own words, [pasted blocks])."""
    pastes = re.findall(r'<pasted_content[^>]*>(.*?)</pasted_content[^>]*>', t, flags=re.S)
    own = re.sub(r'<pasted_content[^>]*>.*?</pasted_content[^>]*>', '', t, flags=re.S).strip()
    return own, [p.strip() for p in pastes]

def tool_label(name, inp):
    if name == 'Bash': return inp.get('description') or 'Ran a command'
    if name in ('Read', 'Write', 'Edit'):
        fp = os.path.basename(inp.get('file_path', ''))
        return {'Read':'Read', 'Write':'Wrote', 'Edit':'Edited'}[name] + ' ' + fp
    if name == 'Skill': return 'Loaded skill: ' + inp.get('skill', '')
    if name == 'ToolSearch': return 'Loaded tools: ' + inp.get('query', '')
    if name == 'Artifact': return 'Tried to publish the prototype as an Artifact'
    if name.startswith('mcp__figma__'): return 'Figma: ' + name.replace('mcp__figma__', '').replace('_', ' ')
    return name

events = []      # ('user', own, pastes, images, ts, queued) | ('text', md) | ('tool', label)
img_n = 0
seen_text = set()
for line in open(src, encoding='utf-8'):
    try: o = json.loads(line)
    except Exception: continue
    t = o.get('type'); ts = o.get('timestamp', '')
    if t == 'user' and not o.get('isMeta') and not o.get('isCompactSummary'):
        c = o['message']['content']
        blocks = [{'type':'text','text':c}] if isinstance(c, str) else c
        if any(b.get('type') == 'tool_result' for b in blocks): continue
        texts, imgs = [], []
        for b in blocks:
            if b.get('type') == 'text': texts.append(b['text'])
            elif b.get('type') == 'image' and b.get('source', {}).get('type') == 'base64':
                img_n += 1; ext = 'png' if 'png' in b['source'].get('media_type', '') else 'jpg'
                fn = f'image-{img_n}.{ext}'
                open(os.path.join(imgdir, fn), 'wb').write(base64.b64decode(b['source']['data']))
                imgs.append(fn)
        raw = clean_user('\n'.join(texts))
        if raw in ('Tool loaded.',) or (not raw and not imgs): continue
        own, pastes = split_paste(raw)
        events.append(('user', own, pastes, imgs, ts, False))
    elif t == 'attachment' and o.get('attachment', {}).get('type') == 'queued_command':
        txt = ' '.join(p.get('text', '') for p in o['attachment'].get('prompt', []) if isinstance(p, dict))
        events.append(('user', clean_user(txt), [], [], ts, True))
    elif t == 'assistant':
        for b in o['message'].get('content', []):
            if b.get('type') == 'text' and b['text'].strip():
                k = b['text'].strip()
                if k in seen_text: continue
                seen_text.add(k); events.append(('text', k))
            elif b.get('type') == 'tool_use':
                events.append(('tool', tool_label(b.get('name', ''), b.get('input', {}))))

# group into turns
turns, cur = [], None
for e in events:
    if e[0] == 'user':
        cur = {'user': e, 'items': []}; turns.append(cur)
    elif cur is not None:
        if e[0] == 'tool' and cur['items'] and cur['items'][-1][0] == 'tools': cur['items'][-1][1].append(e[1])
        elif e[0] == 'tool': cur['items'].append(('tools', [e[1]]))
        else: cur['items'].append(('text', e[1]))

def fmt_time(ts):
    try:
        d = datetime.datetime.fromisoformat(ts.replace('Z', '+00:00')).astimezone()
        return d.strftime('%-I:%M %p')
    except Exception: return ''

data = []
for i, tn in enumerate(turns, 1):
    _, own, pastes, imgs, ts, queued = tn['user']
    data.append({'n': i, 'own': own, 'pastes': pastes, 'imgs': imgs, 'time': fmt_time(ts), 'queued': queued,
                 'items': [{'kind': k, 'v': v} for k, v in tn['items']]})

page = open(os.path.join(os.path.dirname(__file__), 'chat_template.html'), encoding='utf-8').read()
page = page.replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('</', '<\\/'))
page = page.replace('__COUNT__', str(len(data)))
open(os.path.join(out, 'chat-history.html'), 'w', encoding='utf-8').write(page)
print(len(data), 'prompts,', img_n, 'images')
