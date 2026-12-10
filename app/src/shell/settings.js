import { useCallback, useEffect, useState } from 'react'

export const devices = {
  'iphone-se':  { label: 'iPhone SE · 375×667',     w: 375, h: 667, safeTop: 20, safeBottom: 0,  radius: 0,  cutout: 'none' },
  'iphone-16':  { label: 'iPhone 16 · 393×852',     w: 393, h: 852, safeTop: 59, safeBottom: 34, radius: 55, cutout: 'island' },
  'iphone-max': { label: 'iPhone 16 Pro Max · 440×956', w: 440, h: 956, safeTop: 62, safeBottom: 34, radius: 60, cutout: 'island' },
  'pixel':      { label: 'Pixel 9 · 412×915',       w: 412, h: 915, safeTop: 40, safeBottom: 24, radius: 44, cutout: 'punch' },
}

export const fonts = {
  Inter: '"Inter", system-ui, sans-serif',
  'DM Sans': '"DM Sans", system-ui, sans-serif',
  'Plus Jakarta Sans': '"Plus Jakarta Sans", system-ui, sans-serif',
  Nunito: '"Nunito", system-ui, sans-serif',
  System: 'system-ui, -apple-system, "SF Pro Text", sans-serif',
}

export const buttonShapes = { square: '6px', rounded: '12px', soft: '18px', pill: '999px' }

export const defaults = {
  device: 'iphone-16',
  frame: true,
  theme: 'light',
  font: 'Inter',
  fontScale: 1,
  accent: '#3a5bff',
  buttonShape: 'rounded',
  panelOpen: true,
}

const KEY = 'proto-settings-v1'
const load = () => {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return defaults }
}

export function useSettings() {
  const [s, setS] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch {} }, [s])
  const set = useCallback((patch) => setS((prev) => ({ ...prev, ...patch })), [])
  const reset = useCallback(() => setS({ ...defaults, panelOpen: true }), [])
  return [s, set, reset]
}

/** CSS variable overrides applied to .ds-root */
export function tokenOverrides(s) {
  return {
    '--color-accent': s.accent,
    '--font-family': fonts[s.font],
    '--font-scale': s.fontScale,
    '--radius-button': buttonShapes[s.buttonShape],
  }
}
