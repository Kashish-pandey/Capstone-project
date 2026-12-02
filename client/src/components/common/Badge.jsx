import { classNames } from '../../utils/format'

const tones = {
  navy: 'bg-navy/10 text-navy',
  teal: 'bg-teal/10 text-teal',
  brand: 'bg-brand/10 text-brand',
  ok: 'bg-ok/10 text-ok',
  warn: 'bg-warn/15 text-warn',
  danger: 'bg-danger/10 text-danger',
  muted: 'bg-page text-muted',
}

export default function Badge({ children, tone = 'navy', className }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
