const tags = { display: 'h1', title: 'h1', headline: 'h2', 'body-lg': 'p', body: 'p', caption: 'p', label: 'span' }

/** variant: display | title | headline | body-lg | body | caption | label
 *  tone: default | muted | subtle | accent | success | danger | on-accent */
export function Text({ variant = 'body', tone = 'default', weight, as, align, className = '', style, children, ...rest }) {
  const Tag = as || tags[variant] || 'p'
  return (
    <Tag
      className={`ds-text ds-text--${variant} ds-tone--${tone} ${className}`}
      style={{ fontWeight: weight && `var(--weight-${weight})`, textAlign: align, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
