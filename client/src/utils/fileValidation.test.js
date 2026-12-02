import { describe, expect, it } from 'vitest'
import { validateQuizFile } from './fileValidation'

describe('validateQuizFile', () => {
  it('rejects missing files', () => {
    expect(validateQuizFile(null).ok).toBe(false)
  })

  it('rejects unsupported formats', () => {
    const file = new File(['hello'], 'notes.exe', { type: 'application/octet-stream' })
    const result = validateQuizFile(file)
    expect(result.ok).toBe(false)
    expect(result.code).toBe('unsupported_format')
  })

  it('accepts a small pdf', () => {
    const file = new File(['%PDF sample'], 'notes.pdf', { type: 'application/pdf' })
    expect(validateQuizFile(file).ok).toBe(true)
  })

  it('accepts files up to the 20 MB server limit and rejects larger files', () => {
    expect(validateQuizFile({ name: 'notes.txt', type: 'text/plain', size: 20 * 1024 * 1024 }).ok).toBe(true)
    const result = validateQuizFile({ name: 'notes.txt', type: 'text/plain', size: 20 * 1024 * 1024 + 1 })
    expect(result.ok).toBe(false)
    expect(result.code).toBe('too_large')
  })

  it('rejects empty documents', () => {
    const file = new File([], 'empty.txt', { type: 'text/plain' })
    expect(validateQuizFile(file).code).toBe('empty_document')
  })
})
