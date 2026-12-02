import { Link } from 'react-router-dom'
import { calculateGap, gapSeverity } from '../../utils/competency'
import Button from '../common/Button'
import PriorityBadge from '../common/PriorityBadge'

export default function SkillGapList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const gap = calculateGap(item.targetScore, item.currentScore)
        return (
          <li key={item.id} className="rounded-md border border-line p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium text-ink">{item.name}</p>
                <p className="text-xs text-muted">
                  Current {item.currentScore} · Target {item.targetScore} · Gap {gap}
                </p>
              </div>
              <PriorityBadge severity={gapSeverity(gap)} />
            </div>
            <div className="mt-3">
              <Button as="span" variant="secondary" className="!px-0">
                <Link to={`/learning-pathways#${item.pathwayId}`} className="inline-flex rounded-md border border-line px-3 py-1.5 text-sm">
                  Open learning pathway
                </Link>
              </Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
