import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import ProgressBar from '../../components/common/ProgressBar'
import ProviderBadge from '../../components/common/ProviderBadge'
import { fetchCourseById, updateCourseProgress } from '../../services/courseService'
import { useLocalProgress } from '../../hooks/useLocalProgress'
import { useToast } from '../../context/ToastContext'
import Button from '../../components/common/Button'

export default function CourseDetailPage() {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [source, setSource] = useState('demo')
  const { store, setProgress } = useLocalProgress()
  const { push } = useToast()

  useEffect(() => {
    fetchCourseById(id).then((res) => {
      setCourse(res.data)
      setSource(res.source)
    })
  }, [id])

  if (!course) {
    return (
      <Card>
        <p>This demo catalogue does not include that course.</p>
        <Link className="mt-3 inline-block text-brand underline" to="/courses">
          Back to catalogue
        </Link>
      </Card>
    )
  }

  const progress = store[course.id] ?? course.progress

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader title={course.title} description={course.description} />
      <Card>
        <div className="flex flex-wrap gap-2">
          <ProviderBadge provider={course.provider} />
        </div>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted">Domain</dt>
            <dd>{course.domain}</dd>
          </div>
          <div>
            <dt className="text-muted">Difficulty</dt>
            <dd>{course.difficulty}</dd>
          </div>
          <div>
            <dt className="text-muted">Duration</dt>
            <dd>{course.durationHours} hours</dd>
          </div>
        </dl>
        {course.reason ? <p className="mt-4 text-sm text-teal">{course.reason}</p> : null}
        <div className="mt-4">
          <ProgressBar value={progress} label={source === 'api' ? 'Saved learning progress' : 'Local demo progress'} />
        </div>
        <p className="mt-3 text-xs text-muted">
          Demo interaction only. This does not enrol you on an external iGOT or NSSTA course.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            onClick={async () => {
              const next = Math.min(100, progress + 10)
              if (source === 'api') {
                const result = await updateCourseProgress(course.id, next)
                if (result.error) {
                  push(result.error.message, 'error')
                  return
                }
                setCourse((current) => ({ ...current, progress: result.data.progress, status: result.data.status }))
                push('Learning progress saved. No external enrolment was confirmed.', 'success')
              } else {
                setProgress(course.id, next)
                push('Local demo progress updated. No external enrolment was confirmed.', 'success')
              }
            }}
          >
            {source === 'api' ? 'Record course progress' : 'Advance local demo progress'}
          </Button>
          <Link className="rounded-md border border-line px-3 py-2 text-sm" to="/courses">
            Back to catalogue
          </Link>
        </div>
      </Card>
    </div>
  )
}
