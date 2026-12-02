import { describe, expect, it } from 'vitest'
import { api, normalizeError } from './api'

describe('API error states', () => {
  it('sends credentialed requests for HttpOnly-cookie authentication', () => {
    expect(api.defaults.withCredentials).toBe(true)
  })

  it('normalizes timeout errors', () => {
    expect(normalizeError({ code: 'ECONNABORTED' }).code).toBe('timeout')
  })

  it('normalizes HTTP errors', () => {
    const err = { response: { status: 500, data: { message: 'Engine unavailable' } } }
    expect(normalizeError(err)).toMatchObject({ status: 500, message: 'Engine unavailable' })
  })

  it('normalizes network errors when the backend is down', () => {
    expect(normalizeError({ request: {} }).code).toBe('network')
  })
})
