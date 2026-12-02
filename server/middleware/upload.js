const multer = require('multer')
const path = require('path')
const HttpError = require('../utils/httpError')

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.docx', '.pptx', '.txt'])

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024, files: 1 },
  fileFilter(req, file, callback) {
    if (!ALLOWED_EXTENSIONS.has(path.extname(file.originalname).toLowerCase())) {
      return callback(new HttpError(415, 'unsupported_format', 'Upload PDF, DOCX, PPTX, or TXT files only'))
    }
    return callback(null, true)
  },
})

module.exports = upload
