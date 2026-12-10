import { IconButton } from './Button.jsx'
import { Text } from './Text.jsx'

/** Full-screen layout that respects safe areas. header/footer stay fixed; body scrolls. */
export function Screen({ header, footer, background, padded = true, children, className = '' }) {
  return (
    <div className={`ds-screen ${className}`} style={{ background }}>
      {header}
      <div className={`ds-screen__body ${padded ? 'is-padded' : ''} ${header ? '' : 'no-header'}`}>{children}</div>
      {footer && <div className="ds-screen__footer">{footer}</div>}
    </div>
  )
}

/** Top bar. Pass onBack to show a back chevron; right = any node. */
export function NavBar({ title, onBack, left, right, large }) {
  return (
    <header className={`ds-navbar ${large ? 'is-large' : ''}`}>
      <div className="ds-navbar__row">
        <div className="ds-navbar__side">
          {onBack ? <IconButton icon="chevron-left" label="Back" onClick={onBack} /> : left}
        </div>
        {!large && <Text variant="body-lg" weight="semibold" className="ds-navbar__title">{title}</Text>}
        <div className="ds-navbar__side is-right">{right}</div>
      </div>
      {large && <Text variant="title" weight="bold" className="ds-navbar__large">{title}</Text>}
    </header>
  )
}

export function Card({ children, onClick, className = '', style }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className={`ds-card ${onClick ? 'is-pressable' : ''} ${className}`} onClick={onClick} style={style}>
      {children}
    </Tag>
  )
}

export function Stack({ gap = 4, direction = 'column', align, justify, children, style, className = '' }) {
  return (
    <div
      className={className}
      style={{ display: 'flex', flexDirection: direction, gap: `var(--space-${gap})`, alignItems: align, justifyContent: justify, ...style }}
    >
      {children}
    </div>
  )
}
