const HttpError = require('../utils/httpError')

function scoreAssessment(assessment, answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
    throw new HttpError(400, 'invalid_answers', 'Answers must be an object keyed by question ID')
  }
  const questionsById = new Map(assessment.questions.map((question) => [question.id, question]))
  for (const id of Object.keys(answers)) {
    if (!questionsById.has(id)) throw new HttpError(400, 'invalid_answers', `Unknown question ID: ${id}`)
    if (!Number.isInteger(answers[id])) throw new HttpError(400, 'invalid_answers', `Answer for ${id} must be an option index`)
    if (answers[id] < 0 || answers[id] >= questionsById.get(id).options.length) {
      throw new HttpError(400, 'invalid_answers', `Answer for ${id} is outside the available options`)
    }
  }
  let correct = 0
  let incorrect = 0
  let unanswered = 0
  const details = assessment.questions.map((question) => {
    const selected = answers[question.id]
    if (selected == null) unanswered += 1
    else if (selected === question.correctIndex) correct += 1
    else incorrect += 1
    return {
      questionId: question.id,
      selected: selected == null ? null : selected,
      correctIndex: question.correctIndex,
      isCorrect: selected === question.correctIndex,
    }
  })
  const percent = Math.round((correct / assessment.questions.length) * 100)
  return { score: percent, percent, correct, incorrect, unanswered, details }
}

module.exports = { scoreAssessment }
