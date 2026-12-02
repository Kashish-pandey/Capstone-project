import { LEARNING_JOURNEY } from '../../data/activities'
import { classNames } from '../../utils/format'

export default function LearningJourney({ stages = LEARNING_JOURNEY }) {
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {stages.map((stage, index) => (
        <li key={stage.id} className="relative rounded-md border border-line bg-white p-3">
          <p className="text-xs text-muted">Stage {index + 1}</p>
          <p className="mt-1 text-sm font-medium text-ink">{stage.label}</p>
          <p
            className={classNames(
              'mt-2 text-xs font-semibold uppercase tracking-wide',
              stage.status === 'completed' && 'text-ok',
              stage.status === 'current' && 'text-brand',
              stage.status === 'upcoming' && 'text-muted',
            )}
          >
            {stage.status}
          </p>
        </li>
      ))}
    </ol>
  )
}
