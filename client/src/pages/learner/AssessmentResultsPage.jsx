import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../../components/common/Card'
import PageHeader from '../../components/common/PageHeader'
import Badge from '../../components/common/Badge'

export default function AssessmentResultsPage() {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const raw = sessionStorage.getItem(`skillset_result_${id}`)
    setResult(raw ? JSON.parse(raw) : null)
  }, [id])

  if (!result) {
    return (
      <Card>
        <p>No result is stored for this assessment in the current session.</p>
        <Link className="mt-3 inline-block text-brand underline" to="/assessments">
          Back to assessments
        </Link>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        title={result.title || 'Assessment results'}
        description={
          result.source === 'local_demo'
            ? 'Score calculated locally from demonstration answer keys. Server-calculated scores will replace this when the API is connected.'
            : 'Server-calculated score'
        }
      />
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <p className="text-xs text-muted">Score</p>
          <p className="text-2xl font-semibold">{result.percent}%</p>
        </Card>
        <Card>
          <p className="text-xs text-muted">Correct</p>
          <p className="text-2xl font-semibold">{result.correct}</p>
        </Card>
        <Card>
          <p className="text-xs text-muted">Incorrect</p>
          <p className="text-2xl font-semibold">{result.incorrect}</p>
        </Card>
        <Card>
          <p className="text-xs text-muted">Unanswered</p>
          <p className="text-2xl font-semibold">{result.unanswered}</p>
        </Card>
      </div>
      <div className="mt-4 space-y-3">
        {result.questions?.map((question, index) => {
          const detail = result.details.find((d) => d.questionId === question.id)
          return (
            <Card key={question.id}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">
                  {index + 1}. {question.text}
                </p>
                <Badge tone={detail?.isCorrect ? 'ok' : 'danger'}>{detail?.isCorrect ? 'Correct' : 'Incorrect'}</Badge>
              </div>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {question.options.map((opt, i) => (
                  <li key={opt} className={i === question.correctIndex ? 'font-medium text-ok' : ''}>
                    {opt}
                    {detail?.selected === i ? ' (your answer)' : ''}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-muted">{question.explanation}</p>
            </Card>
          )
        })}
      </div>
      {result.allowRetry ? (
        <Link className="mt-4 inline-flex rounded-md bg-navy px-3 py-2 text-sm text-white" to={`/assessments/${id}`}>
          Retry assessment
        </Link>
      ) : null}
    </div>
  )
}
