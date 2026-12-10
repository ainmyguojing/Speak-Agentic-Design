import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const NavCtx = createContext(null)
export const useNav = () => useContext(NavCtx)

const fromHash = (screens, fallback) => {
  const id = window.location.hash.replace(/^#\/?/, '')
  return screens[id] ? id : fallback
}

/**
 * Tiny stack navigator.
 *   const nav = useNav()
 *   nav.push('detail', { id: 1 })            // slide in from right
 *   nav.push('sheet', {}, { as: 'modal' })   // slide up
 *   nav.back() · nav.reset('home') · nav.params
 */
export function NavProvider({ screens, initial, children }) {
  const [stack, setStack] = useState(() => [{ id: fromHash(screens, initial), params: {}, as: 'fade' }])
  const [dir, setDir] = useState('none')

  const push = useCallback((id, params = {}, { as = 'push' } = {}) => {
    if (!screens[id]) return console.warn(`[nav] unknown screen "${id}"`)
    setDir('forward')
    setStack((s) => [...s, { id, params, as }])
  }, [screens])
  const back = useCallback(() => { setDir('back'); setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)) }, [])
  const reset = useCallback((id, params = {}) => { setDir('none'); setStack([{ id, params, as: 'fade' }]) }, [])
  const replace = useCallback((id, params = {}) => { setDir('none'); setStack((s) => [...s.slice(0, -1), { id, params, as: 'fade' }]) }, [])

  const top = stack[stack.length - 1]
  useEffect(() => { history.replaceState(null, '', `#/${top.id}`) }, [top.id])

  const value = { stack, top, params: top.params, dir, push, back, reset, replace, screens, canGoBack: stack.length > 1 }
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>
}

export function NavOutlet() {
  const { stack, top, dir, screens } = useNav()
  const Comp = screens[top.id].component
  // On back, animate using the transition the popped screen came in with.
  const anim = dir === 'back' ? 'back' : dir === 'forward' ? top.as : 'fade'
  return (
    <div key={`${stack.length}-${top.id}`} className={`nav-screen nav-anim--${anim}`}>
      <Comp {...top.params} />
    </div>
  )
}
