import { useSettings } from './shell/settings.js'
import { NavProvider, NavOutlet } from './shell/nav.jsx'
import { DeviceFrame } from './shell/DeviceFrame.jsx'
import { DevPanel } from './shell/DevPanel.jsx'
import { screens, initialScreen } from './screens/index.js'

export default function App() {
  const [settings, set, reset] = useSettings()
  return (
    <NavProvider screens={screens} initial={initialScreen}>
      <div className={`canvas canvas--${settings.theme}`}>
        <DeviceFrame settings={settings}>
          <NavOutlet />
        </DeviceFrame>
        <DevPanel settings={settings} set={set} reset={reset} />
      </div>
    </NavProvider>
  )
}
