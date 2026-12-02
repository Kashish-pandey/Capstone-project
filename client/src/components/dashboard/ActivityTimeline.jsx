import { formatDate } from '../../utils/format'

export default function ActivityTimeline({ items }) {
  return (
    <ol className="space-y-4">
      {items.map((item) => (
        <li key={item.id} className="border-l-2 border-line pl-4">
          <p className="text-sm font-medium text-ink">{item.title}</p>
          <p className="text-xs text-muted">{item.detail}</p>
          <p className="mt-1 text-[11px] text-muted">{formatDate(item.at)}</p>
        </li>
      ))}
    </ol>
  )
}
