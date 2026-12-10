// Screen registry. Add a screen: create the file, register it here, then nav.push('id').
import Start from './Start.jsx'
import Kit from './Kit.jsx'
import Sample from './Sample.jsx'

export const screens = {
  start: { title: 'Start', component: Start },
  sample: { title: 'Sample detail', component: Sample },
  kit: { title: 'Design kit', component: Kit },
}

export const initialScreen = 'start'
