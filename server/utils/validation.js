const HttpError = require('./httpError')

function requiredString(value, field, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new HttpError(400, 'invalid_input', `${field} is required and must be at most ${max} characters`)
  }
  return value.trim()
}

function emailAddress(value) {
  const email = requiredString(value, 'Email', 254).toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'invalid_email', 'Enter a valid email address')
  }
  return email
}

function boundedNumber(value, field, min, max) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < min || number > max) {
    throw new HttpError(400, 'invalid_input', `${field} must be an integer from ${min} to ${max}`)
  }
  return number
}

module.exports = { requiredString, emailAddress, boundedNumber }
