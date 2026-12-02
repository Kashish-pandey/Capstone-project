export function formatPercent(value) {
  return `${Math.round(Number(value) || 0)}%`
}

export function formatHours(value) {
  const n = Number(value) || 0
  return n === 1 ? '1 hour' : `${n} hours`
}

export function formatDate(iso) {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function classNames(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function downloadTextFile(filename, content, mime = 'text/csv;charset=utf-8') {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function toCsv(rows) {
  if (!rows.length) return ''
  const headers = Object.keys(rows[0])
  const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
  const lines = [headers.join(','), ...rows.map((row) => headers.map((key) => escape(row[key])).join(','))]
  return lines.join('\n')
}
