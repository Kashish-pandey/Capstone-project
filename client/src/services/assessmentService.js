import { ASSESSMENT_QUESTIONS, ASSESSMENTS } from '../data/assessments'
import { calculateAssessmentScore } from '../utils/assessmentScoring'
import { api, FORCE_DEMO, normalizeError, withDemoFallback } from './api'

export function fetchAssessments() {
  return withDemoFallback(() => api.get('/assessments'), () => ASSESSMENTS)
}

export function fetchAssessmentQuestions(id) {
  return withDemoFallback(
    () => api.get(`/assessments/${id}/questions`),
    () => {
      const meta = ASSESSMENTS.find((item) => item.id === id)
      const questions = ASSESSMENT_QUESTIONS[id] || []
      return {
        ...meta,
        questions: questions.map(({ correctIndex, explanation, ...rest }) => rest),
        scoringNote: 'Correct answers are withheld until submission.',
      }
    },
  )
}

export async function submitAssessment(id, answersById) {
  if (!FORCE_DEMO) {
    try {
      const { data } = await api.post(`/assessments/${id}/submit`, { answers: answersById })
      return { result: data, source: 'api' }
    } catch (error) {
      return { error: normalizeError(error), source: 'api' }
    }
  }

  const questions = ASSESSMENT_QUESTIONS[id] || []
  const result = calculateAssessmentScore(questions, answersById)
  const meta = ASSESSMENTS.find((item) => item.id === id)
  return {
    result: {
      ...result,
      assessmentId: id,
      title: meta?.title,
      allowRetry: meta?.allowRetry !== false,
      questions,
    },
    source: 'demo',
  }
}
