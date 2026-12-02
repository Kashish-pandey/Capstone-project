import { DEMO_GENERATED_QUIZ } from '../data/assessments'
import { QUIZ_STATES } from '../utils/constants'
import { validateQuizFile } from '../utils/fileValidation'
import { api, FORCE_DEMO, normalizeError } from './api'

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * The backend owns document parsing and provider calls; demo mode uses labelled sample content only.
 */
export async function generateQuiz({ file, config, onState }) {
  const validation = validateQuizFile(file)
  if (!validation.ok) {
    onState?.(validation.code === 'unsupported_format' ? QUIZ_STATES.UNSUPPORTED : QUIZ_STATES.EMPTY)
    return { error: validation, quiz: null }
  }

  if (FORCE_DEMO) {
    if (config.questionType !== 'MCQ') {
      return {
        error: {
          code: 'demo_question_type_unavailable',
          message: 'True/False generation requires the live AI backend. Disable demo mode to generate this question type.',
        },
        quiz: null,
      }
    }
    onState?.(QUIZ_STATES.UPLOADING)
    await delay(400)
    onState?.(QUIZ_STATES.PROCESSING)
    await delay(400)
    onState?.(QUIZ_STATES.GENERATING)
    await delay(500)
    onState?.(QUIZ_STATES.SUCCESS)
    return {
      quiz: {
        ...DEMO_GENERATED_QUIZ,
        topic: config.topic || DEMO_GENERATED_QUIZ.topic,
        difficulty: config.difficulty || DEMO_GENERATED_QUIZ.difficulty,
        language: config.language || 'English',
        sourceFileName: file.name,
        questions: DEMO_GENERATED_QUIZ.questions.slice(0, Number(config.count) || 4),
        demo: true,
        notice:
          'Draft questions loaded from static demonstration content; this is not a live model response.',
      },
      source: 'demo',
    }
  }

  const form = new FormData()
  form.append('file', file)
  form.append('topic', config.topic)
  form.append('count', String(config.count))
  form.append('difficulty', config.difficulty)
  form.append('questionType', config.questionType)
  form.append('language', config.language)

  try {
    onState?.(QUIZ_STATES.UPLOADING)
    const { data } = await api.post('/assessments/quizzes/generate', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    })
    onState?.(QUIZ_STATES.SUCCESS)
    return { quiz: data, source: 'api' }
  } catch (error) {
    const normalized = normalizeError(error)
    if (normalized.code === 'timeout' || normalized.status === 408) {
      onState?.(QUIZ_STATES.TIMEOUT)
    } else {
      onState?.(QUIZ_STATES.FAILURE)
    }
    return { error: normalized, quiz: null }
  }
}

export async function saveQuizDraft(quiz) {
  if (FORCE_DEMO) {
    sessionStorage.setItem('skillset_quiz_draft', JSON.stringify(quiz))
    return { ok: true, source: 'demo' }
  }
  try {
    const { data } = await api.post('/assessments/quizzes/drafts', {
      ...quiz,
      draftId: quiz.draftId,
    })
    return { ok: true, source: 'api', data }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}

export async function publishQuiz(quiz) {
  if (FORCE_DEMO) {
    return {
      error: {
        message: 'Publishing requires the live backend; the draft remains local in demo mode.',
      },
    }
  }
  try {
    const { data } = await api.post('/assessments/quizzes/publish', { id: quiz.draftId || quiz.id })
    return { ok: true, data }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}
