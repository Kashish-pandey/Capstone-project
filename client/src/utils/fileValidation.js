import { QUIZ_FILE_EXTENSIONS, QUIZ_FILE_TYPES, QUIZ_MAX_FILE_BYTES } from './constants'

export function getFileExtension(filename = '') {
  const idx = filename.lastIndexOf('.')
  return idx >= 0 ? filename.slice(idx).toLowerCase() : ''
}

export function validateQuizFile(file) {
  if (!file) {
    return { ok: false, code: 'missing', message: 'Select a learning material file to continue.' }
  }

  const ext = getFileExtension(file.name)
  const typeOk = QUIZ_FILE_TYPES.includes(file.type) || QUIZ_FILE_EXTENSIONS.includes(ext)

  if (!typeOk) {
    return {
      ok: false,
      code: 'unsupported_format',
      message: 'Unsupported format. Upload PDF, DOCX, PPTX, or TXT only.',
    }
  }

  if (file.size > QUIZ_MAX_FILE_BYTES) {
    return {
      ok: false,
      code: 'too_large',
      message: 'File exceeds the 20 MB upload limit. Reduce the file size and try again.',
    }
  }

  if (file.size === 0) {
    return {
      ok: false,
      code: 'empty_document',
      message: 'The selected file is empty. Choose a document that contains learning content.',
    }
  }

  return { ok: true, code: 'ok', message: '' }
}

export function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
