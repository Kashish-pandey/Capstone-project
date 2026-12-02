/**
 * Deterministic local scoring used only when the assessment API is unavailable.
 * Correct answers must not be shown to the learner before submit.
 */
export function calculateAssessmentScore(questions, answersById) {
  const total = questions.length
  let correct = 0

  const details = questions.map((question) => {
    const selected = answersById[question.id]
    const isCorrect = selected != null && selected === question.correctIndex
    if (isCorrect) correct += 1
    return {
      questionId: question.id,
      selected,
      correctIndex: question.correctIndex,
      isCorrect,
    }
  })

  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)
  return {
    total,
    correct,
    incorrect: total - correct,
    unanswered: questions.filter((q) => answersById[q.id] == null).length,
    percent,
    details,
    source: 'local_demo',
  }
}

export function isQuestionAnswered(answersById, questionId) {
  return answersById[questionId] != null
}
