import { useEffect, useState } from 'react'
import { devices, tokenOverrides } from './settings.js'

const useViewport = () => {
  const get = () => ({ w: window.innerWidth, h: window.innerHeight })
  const [v, setV] = useState(get)
  useEffect(() => {
    const on = () => setV(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

export function DeviceFrame({ settings, children }) {
  const vp = useViewport()
  const d = devices[settings.device]
  const onPhone = vp.w <= 500 // real phone: go full-bleed, use the OS safe areas
  const bezel = settings.frame && !onPhone ? 12 : 0
  const scale = onPhone ? 1 : Math.min(1, (vp.h - 48) / (d.h + bezel * 2), (vp.w - 48) / (d.w + bezel * 2))

  const rootStyle = {
    ...tokenOverrides(settings),
    '--safe-top': onPhone ? 'env(safe-area-inset-top, 0px)' : `${d.safeTop}px`,
    '--safe-bottom': onPhone ? 'env(safe-area-inset-bottom, 0px)' : `${d.safeBottom}px`,
  }

  if (onPhone) {
    return (
      <div className="ds-root device-screen is-fullbleed" data-theme={settings.theme} style={rootStyle}>
        {children}
      </div>
    )
  }

  return (
    <div className="device-stage" style={{ width: (d.w + bezel * 2) * scale, height: (d.h + bezel * 2) * scale }}>
      <div
        className={`device ${settings.frame ? 'has-frame' : 'no-frame'}`}
        style={{ padding: bezel, borderRadius: settings.frame ? d.radius + bezel : 0, transform: `scale(${scale})` }}
      >
        <div
          className="ds-root device-screen"
          data-theme={settings.theme}
          style={{ ...rootStyle, width: d.w, height: d.h, borderRadius: settings.frame ? d.radius : 0 }}
        >
          {children}
          {d.safeTop > 0 && <StatusBar cutout={settings.frame ? d.cutout : 'none'} height={d.safeTop} />}
          {d.safeBottom > 0 && <div className="home-indicator" />}
        </div>
      </div>
    </div>
  )
}

function StatusBar({ cutout, height }) {
  return (
    <div className="status-bar" style={{ height: Math.min(height, 54) }}>
      <span className="status-bar__time">9:41</span>
      {cutout === 'island' && <span className="status-bar__island" />}
      {cutout === 'punch' && <span className="status-bar__punch" />}
      <span className="status-bar__icons">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4 10.3 10.3 0 0 0 .8 3.3L2 4.6a8.5 8.5 0 0 1 6-2.4zm0 3.5c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.9a7 7 0 0 0-4.8 1.9l1.2 1.3c1-.9 2.2-1.4 3.6-1.4zm0 3.5c.5 0 1 .2 1.3.5L8 11.6 6.7 9.7c.3-.3.8-.5 1.3-.5z"/></svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".4"/></svg>
      </span>
    </div>
  )
}
