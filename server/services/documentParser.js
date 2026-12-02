const path = require('path')
const mammoth = require('mammoth')
const { PDFParse } = require('pdf-parse')
const JSZip = require('jszip')
const HttpError = require('../utils/httpError')

const MAX_EXTRACTED_BYTES = 100 * 1024

async function parseWithLibrary(parser) {
  try {
    return await parser()
  } catch {
    throw new HttpError(422, 'invalid_document', 'The uploaded document could not be parsed')
  }
}

function decodeXmlText(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
}

async function parseDocument(file) {
  const extension = path.extname(file.originalname).toLowerCase()
  const buffer = file.buffer
  let text = ''

  if (extension === '.txt') {
    text = buffer.toString('utf8')
  } else if (extension === '.pdf') {
    if (buffer.subarray(0, 5).toString() !== '%PDF-') {
      throw new HttpError(400, 'invalid_document', 'The uploaded file is not a valid PDF')
    }
    const parsed = await parseWithLibrary(async () => {
      const parser = new PDFParse({ data: buffer })
      try {
        return await parser.getText()
      } finally {
        await parser.destroy()
      }
    })
    text = parsed.text
  } else if (extension === '.docx' || extension === '.pptx') {
    if (buffer[0] !== 0x50 || buffer[1] !== 0x4b) {
      throw new HttpError(400, 'invalid_document', 'The uploaded Office document is invalid')
    }
    const archive = await parseWithLibrary(() => JSZip.loadAsync(buffer, { checkCRC32: true }))
    const entries = Object.values(archive.files).filter((entry) => !entry.dir)
    const uncompressedSize = entries.reduce((sum, entry) => sum + (entry._data && entry._data.uncompressedSize || 0), 0)
    if (uncompressedSize > 80 * 1024 * 1024) {
      throw new HttpError(413, 'document_too_large', 'The expanded document exceeds the safe parsing limit')
    }
    if (extension === '.docx') {
      if (!archive.file('word/document.xml')) throw new HttpError(400, 'invalid_document', 'The DOCX document content is missing')
      const parsed = await parseWithLibrary(() => mammoth.extractRawText({ buffer }))
      text = parsed.value
    } else {
      const slides = entries.filter((entry) => /^ppt\/slides\/slide\d+\.xml$/i.test(entry.name))
      if (!slides.length) throw new HttpError(400, 'invalid_document', 'The PPTX document contains no slides')
      const slideText = await Promise.all(
        slides.map(async (slide) => {
          const xml = await slide.async('string')
          return [...xml.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)]
            .map((match) => decodeXmlText(match[1]))
            .join(' ')
        }),
      )
      text = slideText.join('\n')
    }
  } else {
    throw new HttpError(415, 'unsupported_format', 'Upload PDF, DOCX, PPTX, or TXT files only')
  }

  text = text.replace(/\u0000/g, '').replace(/[ \t]+\n/g, '\n').trim()
  if (!text) throw new HttpError(422, 'empty_document', 'No readable text was found in the uploaded document')
  const clipped = Buffer.from(text, 'utf8').subarray(0, MAX_EXTRACTED_BYTES).toString('utf8')
  return clipped
}

module.exports = { parseDocument, MAX_EXTRACTED_BYTES }
