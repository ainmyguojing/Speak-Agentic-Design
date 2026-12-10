import { useState } from 'react'
import { Screen, NavBar, Text, Button, IconButton, Card, Stack } from '@design'
import { useNav } from '../shell/nav.jsx'

// Shows the pattern for a pushed screen with a back button, state, and a loading CTA.
export default function Sample() {
  const nav = useNav()
  const [loading, setLoading] = useState(false)
  const submit = () => { setLoading(true); setTimeout(() => { setLoading(false); nav.back() }, 1200) }
  return (
    <Screen
      header={<NavBar title="Detail" onBack={nav.back} right={<IconButton icon="settings" label="Settings" />} />}
      footer={<Button block loading={loading} onClick={submit}>Save</Button>}
    >
      <Stack gap={4}>
        <Text variant="title">Screen title</Text>
        <Text tone="muted">Body copy at the default size. Use the dev panel to try type scale, accent and button shape.</Text>
        <Card><Text variant="headline">Card headline</Text><Text tone="subtle" variant="caption">Supporting caption</Text></Card>
      </Stack>
    </Screen>
  )
}
