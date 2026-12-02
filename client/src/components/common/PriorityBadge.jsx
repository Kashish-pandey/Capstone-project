import Badge from './Badge'

const map = {
  high: { tone: 'danger', label: 'High priority' },
  medium: { tone: 'warn', label: 'Medium priority' },
  low: { tone: 'brand', label: 'Low priority' },
  met: { tone: 'ok', label: 'Target met' },
}

export default function PriorityBadge({ severity }) {
  const item = map[severity] || map.medium
  return <Badge tone={item.tone}>{item.label}</Badge>
}
