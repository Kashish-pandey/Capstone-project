export default function Select({ id, label, value, onChange, options, className = '' }) {
  return (
    <label className={`block text-sm ${className}`} htmlFor={id}>
      {label ? <span className="mb-1 block text-muted">{label}</span> : <span className="sr-only">{id}</span>}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
