import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchAssessments } from '../../services/assessmentService'

export default function AdminAssessmentsPage() {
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
      <PageHeader title="Assessment management" description="Demo assessment inventory. Item banks will be owned by the assessment engine." />
      <Card>
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.id} className="py-3">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-muted">
                {item.domain} · {item.questionsCount} questions · {item.status}
              </p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
