import { Link } from 'react-router-dom'
import ProgressBar from '../common/ProgressBar'
import ProviderBadge from '../common/ProviderBadge'
import Badge from '../common/Badge'

export default function CourseCard({ course }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-white p-4">
      <div className="flex flex-wrap gap-2">
        <ProviderBadge provider={course.provider} />
        {course.recommended ? <Badge tone="warn">Recommended</Badge> : null}
        <Badge tone="muted">Demo listing</Badge>
      </div>
      <h3 className="mt-3 text-base font-semibold text-navy-dark">{course.title}</h3>
      <p className="mt-1 text-sm text-muted">{course.domain}</p>
      <p className="mt-3 flex-1 text-sm text-ink/80">{course.description}</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
        <div>
          <dt>Difficulty</dt>
          <dd className="font-medium text-ink">{course.difficulty}</dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd className="font-medium text-ink">{course.durationHours} hours</dd>
        </div>
      </dl>
      {course.reason ? <p className="mt-3 text-xs text-teal">{course.reason}</p> : null}
      {course.progress > 0 ? (
        <div className="mt-3">
          <ProgressBar value={course.progress} label="Local demo progress" />
        </div>
      ) : null}
      <Link
        to={`/courses/${course.id}`}
        className="mt-4 inline-flex items-center justify-center rounded-md bg-navy px-3 py-2 text-sm font-medium text-white"
      >
        View course
      </Link>
    </article>
  )
}
