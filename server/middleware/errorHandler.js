const multer = require('multer')
const HttpError = require('../utils/httpError')

function notFound(req, res) {
  res.status(404).json({ message: 'Route not found', code: 'not_found' })
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)
  if (error && error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body contains invalid JSON', code: 'invalid_json' })
  }
  if (error && (error.status === 413 || error.type === 'entity.too.large')) {
    return res.status(413).json({ message: 'Request body exceeds the allowed size', code: 'request_too_large' })
  }
  if (error && (error.status === 400 || error.status === 415) && error.type) {
    return res.status(error.status).json({ message: 'Invalid request body', code: 'invalid_request' })
  }
  if (error instanceof multer.MulterError) {
    const tooLarge = error.code === 'LIMIT_FILE_SIZE'
    return res.status(tooLarge ? 413 : 400).json({
      message: tooLarge ? 'Uploaded file exceeds the 20 MB limit' : error.message,
      code: tooLarge ? 'file_too_large' : 'invalid_upload',
    })
  }
  if (error instanceof HttpError) {
    return res.status(error.status).json({ message: error.message, code: error.code })
  }
  if (error && error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message, code: 'validation_error' })
  }
  if (error && error.code === 11000) {
    return res.status(409).json({ message: 'A record with that value already exists', code: 'duplicate_record' })
  }
  if (error && error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid record identifier', code: 'invalid_id' })
  }
  console.error('Unhandled API error:', error)
  return res.status(500).json({ message: 'An unexpected server error occurred', code: 'internal_error' })
}

module.exports = { notFound, errorHandler }
