import { Icon } from './Icon.jsx'

/** variant: primary | secondary | ghost | danger   size: lg | md | sm */
export function Button({
  variant = 'primary', size = 'lg', icon, iconRight, block, loading, disabled, className = '', children, ...rest
}) {
  const iconSize = size === 'sm' ? 16 : 20
  return (
    <button
      className={`ds-btn ds-btn--${variant} ds-btn--${size} ${block ? 'ds-btn--block' : ''} ${loading ? 'is-loading' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <span className="ds-spinner" />}
      {icon && <Icon name={icon} size={iconSize} />}
      {children && <span className="ds-btn__label">{children}</span>}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </button>
  )
}

/** Round icon-only button. variant: ghost | secondary | primary */
export function IconButton({ icon, label, variant = 'ghost', size = 44, className = '', ...rest }) {
  return (
    <button
      className={`ds-iconbtn ds-iconbtn--${variant} ${className}`}
      style={{ width: size, height: size }}
      aria-label={label}
      {...rest}
    >
      <Icon name={icon} size={Math.round(size * 0.5)} />
    </button>
  )
}
