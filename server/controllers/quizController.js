const Assessment = require('../models/Assessment')
const Quiz = require('../models/Quiz')
const { parseDocument } = require('../services/documentParser')
const { generateQuiz } = require('../services/quizGenerator')
const asyncHandler = require('../utils/asyncHandler')
const HttpError = require('../utils/httpError')
const { requiredString } = require('../utils/validation')

const generateQuizDraft = asyncHandler(async (req, res) => {
  if (!req.file) throw new HttpError(400, 'missing_file', 'A document file is required')
  if (!req.file.size) throw new HttpError(400, 'empty_document', 'The selected file is empty')
  const text = await parseDocument(req.file)
  const quiz = await generateQuiz({
    text,
    topic: req.body.topic,
    count: req.body.count,
    difficulty: req.body.difficulty,
    questionType: req.body.questionType || 'MCQ',
    language: req.body.language,
  })
  res.json({ ...quiz, sourceFileName: req.file.originalname })
})

const saveQuizDraft = asyncHandler(async (req, res) => {
  const topic = requiredString(req.body.topic, 'Topic', 160)
  const language = requiredString(req.body.language, 'Language', 40)
  const difficulty = requiredString(req.body.difficulty, 'Difficulty', 30)
  const questionType = requiredString(req.body.questionType || 'MCQ', 'Question type', 30)
  if (!['Beginner', 'Intermediate', 'Advanced'].includes(difficulty)) {
    throw new HttpError(400, 'invalid_input', 'Difficulty must be Beginner, Intermediate, or Advanced')
  }
  if (!['MCQ', 'True/False'].includes(questionType)) throw new HttpError(400, 'invalid_input', 'Unsupported question type')
  if (!Array.isArray(req.body.questions) || !req.body.questions.length || req.body.questions.length > 20) {
    throw new HttpError(400, 'invalid_questions', 'A draft must contain between 1 and 20 questions')
  }
  const questions = req.body.questions.map((question, index) => {
    if (
      typeof question.text !== 'string' ||
      !question.text.trim() ||
      !Array.isArray(question.options) ||
      question.options.length < 2 ||
      question.options.length > 8 ||
      question.options.some((option) => typeof option !== 'string' || !option.trim()) ||
      !Number.isInteger(question.correctIndex) ||
      question.correctIndex < 0 ||
      question.correctIndex >= question.options.length
    ) {
      throw new HttpError(400, 'invalid_questions', `Question ${index + 1} is invalid`)
    }
    return {
      id: `q-${index + 1}`,
      text: question.text.trim(),
      options: question.options.map((option) => option.trim()),
      correctIndex: question.correctIndex,
      explanation: typeof question.explanation === 'string' ? question.explanation.trim() : '',
      difficulty: ['Beginner', 'Intermediate', 'Advanced'].includes(question.difficulty) ? question.difficulty : difficulty,
    }
  })
  const data = {
    topic,
    language,
    difficulty,
    questionType,
    sourceFileName: typeof req.body.sourceFileName === 'string' ? req.body.sourceFileName.slice(0, 255) : '',
    questions,
  }
  let draft
  if (req.body.draftId) {
    draft = await Quiz.findOne({ _id: req.body.draftId, owner: req.user.id, status: 'draft' })
    if (!draft) throw new HttpError(404, 'not_found', 'Quiz draft not found')
    Object.assign(draft, data)
    await draft.save()
  } else {
    draft = await Quiz.create({ ...data, owner: req.user.id })
  }
  res.status(201).json({ id: String(draft._id), status: draft.status })
})

const publishQuiz = asyncHandler(async (req, res) => {
  const id = requiredString(req.body.id, 'Draft ID', 64)
  const draft = await Quiz.findOne({ _id: id, owner: req.user.id })
  if (!draft) throw new HttpError(404, 'not_found', 'Quiz draft not found')
  if (draft.status === 'published') throw new HttpError(409, 'already_published', 'This quiz has already been published')
  const assessment = await Assessment.create({
    slug: `quiz-${String(draft._id)}`,
    title: draft.topic,
    domain: 'General',
    difficulty: draft.difficulty,
    durationMinutes: Math.max(1, draft.questions.length * 2),
    questions: draft.questions,
    status: 'available',
  })
  draft.status = 'published'
  draft.publishedAt = new Date()
  await draft.save()
  res.status(201).json({ id: String(draft._id), assessmentId: assessment.slug, status: draft.status })
})

module.exports = { generateQuizDraft, saveQuizDraft, publishQuiz }
