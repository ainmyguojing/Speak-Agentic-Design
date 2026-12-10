// Icons are auto-loaded from design/icons/*.svg — drop Figma exports in, use by filename.
// Hard-coded fills/strokes are rewritten to currentColor so icons inherit text color.
const files = import.meta.glob('../icons/*.svg', { query: '?raw', import: 'default', eager: true })

const normalize = (svg) =>
  svg
    .replace(/\s(width|height)="[^"]*"/g, '')
    .replace(/(fill|stroke)="(?!none)(?!currentColor)[^"]*"/g, '$1="currentColor"')
    .replace('<svg', '<svg width="100%" height="100%"')

export const icons = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [path.split('/').pop().replace('.svg', ''), normalize(svg)])
)

export function Icon({ name, size = 24, className = '', style, ...rest }) {
  const svg = icons[name]
  if (!svg) console.warn(`[Icon] missing "${name}" — add design/icons/${name}.svg`)
  return (
    <span
      className={`ds-icon ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg || '' }}
      {...rest}
    />
  )
}
