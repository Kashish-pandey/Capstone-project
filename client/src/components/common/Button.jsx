import { classNames } from '../../utils/format'

const variants = {
  primary: 'bg-navy text-white hover:bg-navy-dark disabled:bg-navy/50',
  secondary: 'bg-white text-navy border border-line hover:bg-page',
  teal: 'bg-teal text-white hover:bg-teal/90',
  ghost: 'bg-transparent text-muted hover:bg-page',
  danger: 'bg-danger text-white hover:bg-danger/90',
}

export default function Button({
  children,
  variant = 'primary',
  className,
  type = 'button',
  disabled,
  title,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      title={title}
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition disabled:cursor-not-allowed',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
