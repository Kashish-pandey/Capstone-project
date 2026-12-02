import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchAssessments } from '../../services/assessmentService'

export default function AssessmentsPage() {
  const [items, setItems] = useState([])
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchAssessments().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Assessments and quizzes"
        description="Correct answers are withheld until submission; assessment scores are calculated and stored by the backend."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id}>
            <h2 className="font-semibold text-navy-dark">{item.title}</h2>
            <p className="mt-1 text-sm text-muted">
              {item.domain} · {item.questionsCount} questions · {item.durationMinutes} minutes · {item.difficulty}
            </p>
            {item.lastScore != null ? <p className="mt-2 text-sm">Last demo score: {item.lastScore}%</p> : null}
            <Link
              aria-disabled={item.status === 'completed' && !item.allowRetry}
              className={`mt-4 inline-flex rounded-md px-3 py-2 text-sm font-medium text-white ${item.status === 'completed' && !item.allowRetry ? 'pointer-events-none bg-muted' : 'bg-navy'}`}
              to={`/assessments/${item.id}`}
            >
              {item.status === 'completed' && !item.allowRetry ? 'Completed' : item.status === 'completed' ? 'Retry assessment' : 'Start assessment'}
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
