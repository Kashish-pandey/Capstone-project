import api from './api'

export async function generateQuiz({ file, topic, count, difficulty, questionType, language }) {
  const body = new FormData()
  body.append('file', file)
  body.append('topic', topic)
  body.append('count', String(count))
  body.append('difficulty', difficulty)
  body.append('questionType', questionType)
  body.append('language', language)
  const { data } = await api.post('/quizzes/generate', body, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function submitAttempt(assessmentId, answers) {
  const { data } = await api.post(`/assessments/${assessmentId}/attempts`, { answers })
  return data
}
