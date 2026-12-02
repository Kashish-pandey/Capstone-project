import { useMemo, useState } from 'react'
import FileDropzone from '../../components/assessments/FileDropzone'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import Select from '../../components/common/Select'
import { useToast } from '../../context/ToastContext'
import { generateQuiz, publishQuiz, saveQuizDraft } from '../../services/quizService'
import { QUIZ_STATES } from '../../utils/constants'

const STATE_COPY = {
  [QUIZ_STATES.IDLE]: 'Select a file and configure the quiz.',
  [QUIZ_STATES.FILE_SELECTED]: 'File selected. Configure options, then generate.',
  [QUIZ_STATES.UPLOADING]: 'Uploading document.',
  [QUIZ_STATES.PROCESSING]: 'Processing document.',
  [QUIZ_STATES.GENERATING]: 'Generating questions with the configured AI provider.',
  [QUIZ_STATES.SUCCESS]: 'Draft questions ready.',
  [QUIZ_STATES.FAILURE]: 'Generation failed.',
  [QUIZ_STATES.UNSUPPORTED]: 'Unsupported format.',
  [QUIZ_STATES.EMPTY]: 'Empty or invalid document.',
  [QUIZ_STATES.TIMEOUT]: 'The request timed out.',
}

function emptyQuestion() {
  return {
    id: crypto.randomUUID(),
    text: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
    difficulty: 'Beginner',
  }
}

export default function QuizStudioPage() {
  const { push } = useToast()
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [state, setState] = useState(QUIZ_STATES.IDLE)
  const [quiz, setQuiz] = useState(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [publishOpen, setPublishOpen] = useState(false)
  const [config, setConfig] = useState({
    topic: 'Price statistics',
    count: 4,
    difficulty: 'Intermediate',
    questionType: 'MCQ',
    language: 'English',
  })

  const busy = [QUIZ_STATES.UPLOADING, QUIZ_STATES.PROCESSING, QUIZ_STATES.GENERATING].includes(state)
  const canGenerate = Boolean(file) && !fileError && !busy

  const questions = quiz?.questions || []

  function onFile(next, result) {
    setFile(next)
    if (!next) {
      setFileError('')
      setState(QUIZ_STATES.IDLE)
      return
    }
    if (!result.ok) {
      setFileError(result.message)
      setState(result.code === 'unsupported_format' ? QUIZ_STATES.UNSUPPORTED : QUIZ_STATES.EMPTY)
      return
    }
    setFileError('')
    setState(QUIZ_STATES.FILE_SELECTED)
  }

  async function onGenerate() {
    const result = await generateQuiz({ file, config, onState: setState })
    if (result.error) {
      setFileError(result.error.message)
      push(result.error.message, 'error')
      return
    }
    setQuiz(result.quiz)
    push(result.source === 'demo' ? 'Draft questions loaded from the demo adapter.' : 'AI-generated draft is ready for review.', result.source === 'demo' ? 'info' : 'success')
  }

  function updateQuestion(id, patch) {
    setQuiz((current) => ({
      ...current,
      questions: current.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    }))
  }

  function updateOption(id, index, value) {
    setQuiz((current) => ({
      ...current,
      questions: current.questions.map((q) =>
        q.id === id ? { ...q, options: q.options.map((opt, i) => (i === index ? value : opt)) } : q,
      ),
    }))
  }

  const preview = useMemo(() => questions, [questions])

  async function onSaveDraft() {
    const result = await saveQuizDraft(quiz)
    if (result.error) {
      push(result.error.message, 'error')
      return
    }
    if (result.source === 'api') {
      setQuiz((current) => ({ ...current, draftId: result.data.id }))
      push('Draft saved on the server.', 'success')
    } else {
      push('Draft saved locally in this browser session.', 'success')
    }
  }

  async function onPublish() {
    const saved = await saveQuizDraft(quiz)
    if (saved.error) {
      push(saved.error.message, 'error')
      setPublishOpen(false)
      return
    }
    const publishable = saved.source === 'api' ? { ...quiz, draftId: saved.data.id } : quiz
    if (saved.source === 'api') setQuiz((current) => ({ ...current, draftId: saved.data.id }))
    const result = await publishQuiz(publishable)
    push(result.ok ? `Quiz published as ${result.data.assessmentId}.` : result.error.message, result.ok ? 'success' : 'error')
    setPublishOpen(false)
  }

  return (
    <div>
      <PageHeader
        title="AI Quiz Studio"
        description="Generate a question draft from uploaded learning material. AI provider credentials remain server-side."
      />
      <Card>
        <p className="text-sm font-medium text-navy">Status: {STATE_COPY[state]}</p>
        <div className="mt-4">
          <FileDropzone file={file} onFile={onFile} error={fileError} />
        </div>
        {busy ? (
          <div className="mt-3">
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full w-2/3 animate-pulse bg-brand" />
            </div>
            <p className="mt-1 text-xs text-muted">Progress is approximate while the document and quiz are processed.</p>
          </div>
        ) : null}
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <label className="text-sm">
            <span className="mb-1 block text-muted">Topic</span>
            <input
              className="w-full rounded-md border border-line px-3 py-2"
              value={config.topic}
              onChange={(e) => setConfig({ ...config, topic: e.target.value })}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block text-muted">Number of questions</span>
            <input
              type="number"
              min="1"
              max="20"
              className="w-full rounded-md border border-line px-3 py-2"
              value={config.count}
              onChange={(e) => setConfig({ ...config, count: Number(e.target.value) })}
            />
          </label>
          <Select
            id="q-diff"
            label="Difficulty"
            value={config.difficulty}
            onChange={(value) => setConfig({ ...config, difficulty: value })}
            options={['Beginner', 'Intermediate', 'Advanced'].map((d) => ({ value: d, label: d }))}
          />
          <Select
            id="q-type"
            label="Question type"
            value={config.questionType}
            onChange={(value) => setConfig({ ...config, questionType: value })}
            options={[
              { value: 'MCQ', label: 'Four-option MCQ' },
              { value: 'True/False', label: 'True or False' },
            ]}
          />
          <Select
            id="q-lang"
            label="Language"
            value={config.language}
            onChange={(value) => setConfig({ ...config, language: value })}
            options={[
              { value: 'English', label: 'English' },
              { value: 'Hindi', label: 'Hindi' },
            ]}
          />
        </div>
        <Button className="mt-4" disabled={!canGenerate} title={!canGenerate ? 'Select a valid file first' : undefined} onClick={onGenerate}>
          Generate quiz
        </Button>
      </Card>

      {quiz ? (
        <Card className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Question editor</h2>
            <p className="text-xs text-muted">{quiz.notice}</p>
          </div>
          <div className="mt-4 space-y-4">
            {questions.map((question, index) => (
              <div key={question.id} className="rounded-md border border-line p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Question {index + 1}</p>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      setQuiz((current) => ({
                        ...current,
                        questions: current.questions.filter((q) => q.id !== question.id),
                      }))
                    }
                  >
                    Delete
                  </Button>
                </div>
                <label className="mt-2 block text-sm">
                  Question text
                  <textarea
                    className="mt-1 w-full rounded-md border border-line px-3 py-2"
                    rows={2}
                    value={question.text}
                    onChange={(e) => updateQuestion(question.id, { text: e.target.value })}
                  />
                </label>
                <div className="mt-2 grid gap-2 md:grid-cols-2">
                  {question.options.map((opt, optIndex) => (
                    <label key={optIndex} className="text-sm">
                      Option {optIndex + 1}
                      <input
                        className="mt-1 w-full rounded-md border border-line px-3 py-2"
                        value={opt}
                        onChange={(e) => updateOption(question.id, optIndex, e.target.value)}
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-2 grid gap-2 md:grid-cols-2">
                  <Select
                    id={`correct-${question.id}`}
                    label="Correct answer"
                    value={String(question.correctIndex)}
                    onChange={(value) => updateQuestion(question.id, { correctIndex: Number(value) })}
                    options={question.options.map((_, i) => ({ value: String(i), label: `Option ${i + 1}` }))}
                  />
                  <Select
                    id={`diff-${question.id}`}
                    label="Difficulty"
                    value={question.difficulty}
                    onChange={(value) => updateQuestion(question.id, { difficulty: value })}
                    options={['Beginner', 'Intermediate', 'Advanced'].map((d) => ({ value: d, label: d }))}
                  />
                </div>
                <label className="mt-2 block text-sm">
                  Explanation
                  <textarea
                    className="mt-1 w-full rounded-md border border-line px-3 py-2"
                    rows={2}
                    value={question.explanation}
                    onChange={(e) => updateQuestion(question.id, { explanation: e.target.value })}
                  />
                </label>
                <Button
                  className="mt-2"
                  variant="secondary"
                  disabled
                  title="Per-question regeneration is not supported yet."
                >
                  Regenerate question
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setQuiz((current) => ({ ...current, questions: [...current.questions, emptyQuestion()] }))}>
              Add question
            </Button>
            <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
              Preview quiz
            </Button>
            <Button onClick={onSaveDraft}>
              Save draft
            </Button>
            <Button variant="teal" onClick={() => setPublishOpen(true)}>
              Publish
            </Button>
          </div>
        </Card>
      ) : null}

      <Modal open={previewOpen} title="Quiz preview" onClose={() => setPreviewOpen(false)}>
        <ol className="space-y-3 text-sm">
          {preview.map((q, i) => (
            <li key={q.id}>
              <p className="font-medium">
                {i + 1}. {q.text}
              </p>
              <ul className="mt-1 list-disc pl-5">
                {q.options.map((opt) => (
                  <li key={opt}>{opt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Modal>
      <ConfirmDialog
        open={publishOpen}
        title="Publish quiz"
        message="Publishing creates an assessment for learners and is restricted to administrators."
        confirmLabel="Understood"
        onClose={() => setPublishOpen(false)}
        onConfirm={onPublish}
      />
    </div>
  )
}
