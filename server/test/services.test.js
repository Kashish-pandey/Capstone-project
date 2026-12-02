const test = require('node:test')
const assert = require('node:assert/strict')
const { scoreAssessment } = require('../services/scoringService')
const { calculateGap, recommendCourses } = require('../services/recommendationService')
const { validateQuestions, parseJsonResponse } = require('../services/quizGenerator')
const { parseDocument } = require('../services/documentParser')
const JSZip = require('jszip')

test('assessment scoring is calculated from answer keys and counts unanswered items', () => {
  const assessment = {
    questions: [
      { id: 'one', options: ['A', 'B'], correctIndex: 1 },
      { id: 'two', options: ['A', 'B'], correctIndex: 0 },
      { id: 'three', options: ['A', 'B'], correctIndex: 1 },
    ],
  }
  assert.deepEqual(scoreAssessment(assessment, { one: 1, two: 1 }), {
    score: 33,
    percent: 33,
    correct: 1,
    incorrect: 1,
    unanswered: 1,
    details: [
      { questionId: 'one', selected: 1, correctIndex: 1, isCorrect: true },
      { questionId: 'two', selected: 1, correctIndex: 0, isCorrect: false },
      { questionId: 'three', selected: null, correctIndex: 1, isCorrect: false },
    ],
  })
})

test('assessment scoring rejects unknown question IDs and out-of-range option indexes', () => {
  const assessment = { questions: [{ id: 'one', options: ['A', 'B'], correctIndex: 0 }] }
  assert.throws(() => scoreAssessment(assessment, { extra: 0 }), { code: 'invalid_answers' })
  assert.throws(() => scoreAssessment(assessment, { one: 2 }), { code: 'invalid_answers' })
})

test('competency gaps never become negative and course recommendations follow matching gaps', () => {
  assert.equal(calculateGap(90, 80), 0)
  assert.equal(calculateGap(48, 80), 32)
  const result = recommendCourses(
    [{ name: 'Python', currentScore: 40, targetScore: 80 }],
    [{ title: 'Python essentials', competencyNames: ['Python'] }, { title: 'Other', competencyNames: ['Sampling'] }],
  )
  assert.equal(result[0].recommended, true)
  assert.equal(result[1].recommended, false)
})

test('quiz output parser and validator reject invalid or incomplete model output', () => {
  assert.deepEqual(parseJsonResponse('```json\n{"questions":[]}\n```'), { questions: [] })
  assert.throws(() => parseJsonResponse('not JSON'), { code: 'ai_invalid_response' })
  assert.throws(
    () => validateQuestions({ questions: [{ text: 'Question', options: ['A'], correctIndex: 0 }] }, 1, 'MCQ', 'Beginner'),
    { code: 'ai_invalid_response' },
  )
  assert.equal(
    validateQuestions({ questions: [{ text: 'True?', options: ['True', 'False'], correctIndex: 0 }] }, 1, 'True/False', 'Beginner').length,
    1,
  )
})

test('document parser extracts TXT, DOCX, and PPTX text and rejects empty or invalid documents', async () => {
  const file = (text) => ({ originalname: 'notes.txt', buffer: Buffer.from(text) })
  assert.equal(await parseDocument(file('Learning material for learners.')), 'Learning material for learners.')
  await assert.rejects(parseDocument(file(' \n ')), { code: 'empty_document' })

  const docx = new JSZip()
  docx.file('[Content_Types].xml', '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/></Types>')
  docx.file('_rels/.rels', '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
  docx.file('word/document.xml', '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>DOCX learning text</w:t></w:r></w:p></w:body></w:document>')
  const docxBuffer = await docx.generateAsync({ type: 'nodebuffer' })
  assert.match(await parseDocument({ originalname: 'notes.docx', buffer: docxBuffer }), /DOCX learning text/)

  const pptx = new JSZip()
  pptx.file('ppt/slides/slide1.xml', '<p:sld xmlns:a="urn:a"><a:p><a:r><a:t>PPTX learning text</a:t></a:r></a:p></p:sld>')
  const pptxBuffer = await pptx.generateAsync({ type: 'nodebuffer' })
  assert.match(await parseDocument({ originalname: 'slides.pptx', buffer: pptxBuffer }), /PPTX learning text/)
  await assert.rejects(
    parseDocument({ originalname: 'fake.pdf', buffer: Buffer.from('not a PDF') }),
    { code: 'invalid_document' },
  )

  const pdfObjects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  const stream = 'BT /F1 12 Tf 72 720 Td (PDF learning text) Tj ET'
  pdfObjects.push(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`)
  let pdfContent = '%PDF-1.4\n'
  const offsets = [0]
  for (const [index, object] of pdfObjects.entries()) {
    offsets.push(Buffer.byteLength(pdfContent))
    pdfContent += `${index + 1} 0 obj\n${object}\nendobj\n`
  }
  const xrefOffset = Buffer.byteLength(pdfContent)
  pdfContent += `xref\n0 ${pdfObjects.length + 1}\n0000000000 65535 f \n`
  pdfContent += offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')
  pdfContent += `trailer\n<< /Size ${pdfObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  assert.match(
    await parseDocument({ originalname: 'notes.pdf', buffer: Buffer.from(pdfContent) }),
    /PDF learning text/,
  )
})
