import { Screen, NavBar, Text, Button, IconButton, Card, Stack, Icon, icons } from '@design'
import { useNav } from '../shell/nav.jsx'

// Living reference of every token + component — compare against the Figma library.
const colors = [
  'bg', 'surface', 'surface-raised', 'border', 'text', 'text-muted', 'text-subtle',
  'accent', 'accent-pressed', 'accent-subtle', 'on-accent', 'success', 'warning', 'danger',
]
const type = ['display', 'title', 'headline', 'body-lg', 'body', 'caption', 'label']

const Section = ({ title, children }) => (
  <Stack gap={3} style={{ marginBottom: 'var(--space-8)' }}>
    <Text variant="label" tone="subtle">{title}</Text>
    {children}
  </Stack>
)

export default function Kit() {
  const nav = useNav()
  return (
    <Screen header={<NavBar title="Design kit" large right={nav.canGoBack && <IconButton icon="close" label="Close" variant="secondary" size={36} onClick={nav.back} />} />}>
      <Section title="Color">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-2)' }}>
          {colors.map((c) => (
            <Stack key={c} direction="row" gap={2} align="center">
              <span style={{ width: 28, height: 28, borderRadius: 8, background: `var(--color-${c})`, boxShadow: 'inset 0 0 0 1px var(--color-border-strong)' }} />
              <Text variant="caption" tone="muted">{c}</Text>
            </Stack>
          ))}
        </div>
      </Section>

      <Section title="Type">
        {type.map((t) => (
          <div key={t}>
            <Text variant={t}>{t === 'label' ? 'Label text' : 'The quick brown fox'}</Text>
            <Text variant="caption" tone="subtle">{t}</Text>
          </div>
        ))}
      </Section>

      <Section title="Buttons">
        <Button block>Primary</Button>
        <Button block variant="secondary" icon="plus">Secondary</Button>
        <Button block variant="ghost">Ghost</Button>
        <Stack direction="row" gap={2} style={{ flexWrap: 'wrap' }}>
          <Button size="md">Medium</Button>
          <Button size="sm" variant="secondary">Small</Button>
          <Button size="md" loading>Loading</Button>
          <Button size="md" disabled>Disabled</Button>
        </Stack>
        <Stack direction="row" gap={3}>
          <IconButton icon="mic" label="Mic" variant="primary" size={56} />
          <IconButton icon="play" label="Play" variant="secondary" />
          <IconButton icon="close" label="Close" />
        </Stack>
      </Section>

      <Section title={`Icons · ${Object.keys(icons).length} in design/icons`}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
          {Object.keys(icons).map((n) => (
            <Stack key={n} gap={1} align="center">
              <Icon name={n} />
              <Text variant="caption" tone="subtle" style={{ fontSize: 10 }}>{n}</Text>
            </Stack>
          ))}
        </div>
      </Section>

      <Section title="Card">
        <Card onClick={() => {}}>
          <Text variant="headline">Pressable card</Text>
          <Text tone="muted">radius-card · shadow-sm · border</Text>
        </Card>
      </Section>
    </Screen>
  )
}
