import { cn } from '../../lib/cn'

const variants = {
  primary: 'bg-terra-500 text-white hover:bg-terra-600 active:bg-terra-700 shadow-btn disabled:bg-terra-200',
  secondary: 'bg-gold-500 text-ink hover:bg-gold-600 active:bg-gold-700 shadow-btn-gold disabled:bg-gold-200',
  outline: 'bg-white border border-sand-300 text-ink hover:bg-sand-50 active:bg-sand-100 disabled:opacity-50',
  ghost: 'text-ink-muted hover:bg-sand-100 active:bg-sand-200 disabled:opacity-50',
  danger: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 disabled:bg-red-200',
  forest: 'bg-forest-600 text-white hover:bg-forest-700 active:bg-forest-800 disabled:bg-forest-200',
}

const sizes = {
  sm: 'h-9 px-4 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-14 px-6 text-base rounded-2xl gap-2',
  icon: 'h-10 w-10 rounded-xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  loading,
  disabled,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium font-sans transition-all duration-150 select-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terra-400 focus-visible:ring-offset-2',
        'active:scale-[0.97]',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        children
      )}
    </button>
  )
}
