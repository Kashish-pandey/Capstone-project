import { Search } from 'lucide-react'

export default function SearchInput({ value, onChange, placeholder = 'Search', id = 'search' }) {
  return (
    <label className="relative block min-w-[180px] flex-1" htmlFor={id}>
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-line bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted"
      />
    </label>
  )
}
