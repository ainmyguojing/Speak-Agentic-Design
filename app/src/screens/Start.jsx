import { Screen, Text, Button, Card, Stack, Icon } from '@design'
import { useNav } from '../shell/nav.jsx'

// Placeholder entry screen. Replace once the brief is in.
export default function Start() {
  const nav = useNav()
  return (
    <Screen
      footer={
        <Stack gap={2}>
          <Button block onClick={() => nav.push('sample')}>Continue</Button>
          <Button block variant="ghost" onClick={() => nav.push('kit', {}, { as: 'modal' })}>View design kit</Button>
        </Stack>
      }
    >
      <Stack gap={2} style={{ marginTop: 'var(--space-10)' }}>
        <Text variant="label" tone="accent">Prototype starter</Text>
        <Text variant="display">Ready when the brief is.</Text>
        <Text variant="body-lg" tone="muted">Tokens, components and a navigator are wired up. Swap this screen for the first step of the flow.</Text>
      </Stack>
      <Stack gap={3} style={{ marginTop: 'var(--space-8)' }}>
        {['Tokens in design/tokens.css', 'Components in design/components', 'Screens in app/src/screens'].map((t) => (
          <Card key={t}>
            <Stack direction="row" gap={3} align="center">
              <Icon name="check" size={20} style={{ color: 'var(--color-accent)' }} />
              <Text>{t}</Text>
            </Stack>
          </Card>
        ))}
      </Stack>
    </Screen>
  )
}
