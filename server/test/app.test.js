const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('../app')

test('health endpoint and authentication boundaries return honest API status', async (t) => {
  const server = app.listen(0)
  t.after(() => new Promise((resolve) => server.close(resolve)))
  await new Promise((resolve) => server.once('listening', resolve))
  const baseUrl = `http://127.0.0.1:${server.address().port}`

  const healthResponse = await fetch(`${baseUrl}/health`)
  assert.equal(healthResponse.status, 200)
  assert.deepEqual(await healthResponse.json(), { status: 'ok', database: 'disconnected' })

  const protectedResponse = await fetch(`${baseUrl}/api/auth/me`)
  assert.equal(protectedResponse.status, 401)
  assert.equal((await protectedResponse.json()).code, 'unauthorized')

  const adminResponse = await fetch(`${baseUrl}/api/analytics/admin/overview`)
  assert.equal(adminResponse.status, 401)

  const invalidJson = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"name":',
  })
  assert.equal(invalidJson.status, 400)
  assert.equal((await invalidJson.json()).code, 'invalid_json')

  const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, { method: 'POST' })
  assert.equal(logoutResponse.status, 200)
  assert.match(logoutResponse.headers.get('set-cookie'), /skillset_token=;/)
})
