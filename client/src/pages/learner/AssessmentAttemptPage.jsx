import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import ProgressBar from '../../components/common/ProgressBar'
import Spinner from '../../components/common/Spinner'
import { fetchAssessmentQuestions, submitAssessment } from '../../services/assessmentService'
import { classNames } from '../../utils/format'

export default function AssessmentAttemptPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [meta, setMeta] = useState(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirm, setConfirm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitError, setSubmitError] = useState('')
  const [source, setSource] = useState('demo')

  useEffect(() => {
    setLoading(true)
    fetchAssessmentQuestions(id).then((res) => {
      setMeta(res.data)
      setSource(res.source)
      setLoading(false)
    })
  }, [id])

  if (loading) return <Spinner label="Loading assessment" />
  if (!meta?.questions?.length) {
    return <Card>This assessment is not available in the demo set.</Card>
  }

  const question = meta.questions[index]
  const answeredCount = meta.questions.filter((q) => answers[q.id] != null).length

  async function onSubmit() {
    setSubmitError('')
    const submission = await submitAssessment(id, answers)
    if (submission.error) {
      setSubmitError(submission.error.message)
      return
    }
    const { result } = submission
    sessionStorage.setItem(`skillset_result_${id}`, JSON.stringify(result))
    navigate(`/assessment-results/${id}`)
  }

  return (
    <div data-testid="assessment-attempt">
      <DemoBanner source={source} />
      <p className="text-sm text-muted">{meta.title}</p>
      <h1 className="text-xl font-semibold text-navy-dark">Question {index + 1} of {meta.questions.length}</h1>
      <div className="mt-3">
        <ProgressBar value={(answeredCount / meta.questions.length) * 100} label="Answered" />
      </div>
      <Card className="mt-4">
        <p className="font-medium">{question.text}</p>
        <fieldset className="mt-4 space-y-2">
          <legend className="sr-only">Answer options</legend>
          {question.options.map((option, optionIndex) => (
            <label
              key={option}
              className={classNames(
                'flex cursor-pointer items-start gap-2 rounded-md border px-3 py-2 text-sm',
                answers[question.id] === optionIndex ? 'border-brand bg-brand/5' : 'border-line',
              )}
            >
              <input
                type="radio"
                name={question.id}
                checked={answers[question.id] === optionIndex}
                onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" disabled={index === 0} onClick={() => setIndex((v) => v - 1)}>
            Previous
          </Button>
          <Button variant="secondary" disabled={index === meta.questions.length - 1} onClick={() => setIndex((v) => v + 1)}>
            Next
          </Button>
          <Button onClick={() => setConfirm(true)}>Submit</Button>
        </div>
        {submitError ? <p role="alert" className="mt-3 text-sm text-danger">{submitError}</p> : null}
      </Card>
      <div className="mt-4 flex flex-wrap gap-2">
        {meta.questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setIndex(i)}
            className={classNames(
              'h-9 w-9 rounded-md border text-sm',
              i === index ? 'border-navy bg-navy text-white' : 'border-line bg-white',
              answers[q.id] != null && i !== index ? 'text-ok' : '',
            )}
            aria-label={`Question ${i + 1}${answers[q.id] != null ? ' answered' : ' unanswered'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <ConfirmDialog
        open={confirm}
        title="Submit assessment"
        message={`${meta.questions.length - answeredCount} question(s) unanswered. Submit anyway? Correct answers are revealed only after submission.`}
        confirmLabel="Submit"
        onClose={() => setConfirm(false)}
        onConfirm={onSubmit}
      />
    </div>
  )
}
