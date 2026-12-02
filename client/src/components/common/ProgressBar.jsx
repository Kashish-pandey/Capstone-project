export default function ProgressBar({ value = 0, label }) {
  const width = Math.min(100, Math.max(0, value))
  return (
    <div>
      {label ? (
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>{label}</span>
          <span>{Math.round(width)}%</span>
        </div>
      ) : null}
      <div className="h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={width} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand" style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}
