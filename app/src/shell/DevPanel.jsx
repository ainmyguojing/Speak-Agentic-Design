import { useEffect } from 'react'
import { devices, fonts, buttonShapes, defaults } from './settings.js'
import { useNav } from './nav.jsx'

const SWATCHES = ['#3a5bff', '#7c3aed', '#0ea5a4', '#16a34a', '#f97316', '#e11d48', '#151518']

export function DevPanel({ settings: s, set, reset }) {
  const nav = useNav()

  // "\" toggles the panel — hide it while presenting.
  useEffect(() => {
    const on = (e) => {
      if (e.key === '\\' && !/input|select|textarea/i.test(e.target.tagName)) set({ panelOpen: !s.panelOpen })
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [s.panelOpen, set])

  if (window.innerWidth <= 500) return null
  if (!s.panelOpen) return <button className="dev-fab" onClick={() => set({ panelOpen: true })} title="Show controls ( \\ )">⚙</button>

  return (
    <aside className="dev-panel">
      <header>
        <strong>Display</strong>
        <span className="dev-hint">\ to hide</span>
        <button className="dev-x" onClick={() => set({ panelOpen: false })} aria-label="Hide">×</button>
      </header>

      <Field label="Screen">
        <select value={nav.top.id} onChange={(e) => nav.reset(e.target.value)}>
          {Object.entries(nav.screens).map(([id, sc]) => <option key={id} value={id}>{sc.title || id}</option>)}
        </select>
      </Field>

      <Field label="Device">
        <select value={s.device} onChange={(e) => set({ device: e.target.value })}>
          {Object.entries(devices).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
        </select>
      </Field>

      <Field label="Frame">
        <Seg value={s.frame ? 'on' : 'off'} options={['on', 'off']} onChange={(v) => set({ frame: v === 'on' })} />
      </Field>

      <Field label="Theme">
        <Seg value={s.theme} options={['light', 'dark']} onChange={(theme) => set({ theme })} />
      </Field>

      <Field label="Font">
        <select value={s.font} onChange={(e) => set({ font: e.target.value })}>
          {Object.keys(fonts).map((f) => <option key={f}>{f}</option>)}
        </select>
      </Field>

      <Field label={`Type scale · ${Math.round(s.fontScale * 100)}%`}>
        <input type="range" min="0.85" max="1.3" step="0.05" value={s.fontScale}
          onChange={(e) => set({ fontScale: Number(e.target.value) })} />
      </Field>

      <Field label="Accent">
        <div className="dev-swatches">
          {SWATCHES.map((c) => (
            <button key={c} className={`dev-swatch ${s.accent === c ? 'is-on' : ''}`} style={{ background: c }}
              onClick={() => set({ accent: c })} aria-label={c} />
          ))}
          <input type="color" value={s.accent} onChange={(e) => set({ accent: e.target.value })} />
        </div>
      </Field>

      <Field label="Button shape">
        <Seg value={s.buttonShape} options={Object.keys(buttonShapes)} onChange={(buttonShape) => set({ buttonShape })} />
      </Field>

      <footer>
        <button className="dev-link" onClick={reset}>Reset to defaults</button>
        <span className="dev-hint">default accent {defaults.accent}</span>
      </footer>
    </aside>
  )
}

const Field = ({ label, children }) => (
  <label className="dev-field">
    <span>{label}</span>
    {children}
  </label>
)

const Seg = ({ value, options, onChange }) => (
  <div className="dev-seg">
    {options.map((o) => (
      <button key={o} type="button" className={value === o ? 'is-on' : ''} onClick={() => onChange(o)}>{o}</button>
    ))}
  </div>
)
