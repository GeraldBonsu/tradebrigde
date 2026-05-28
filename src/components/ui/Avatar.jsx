import { cn } from '../../lib/cn'

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
}

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

const bgColors = ['bg-terra-100 text-terra-700', 'bg-gold-100 text-gold-700', 'bg-forest-100 text-forest-700', 'bg-sand-200 text-ink-soft']

function colorFor(name) {
  const idx = name.charCodeAt(0) % bgColors.length
  return bgColors[idx]
}

export default function Avatar({ name = '', src, size = 'md', className }) {
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-display font-bold flex-shrink-0 overflow-hidden',
        !src && colorFor(name),
        sizes[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  )
}
