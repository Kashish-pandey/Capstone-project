require('dotenv').config()

const app = require('./app')
const connectDatabase = require('./config/db')

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters')
  }
  await connectDatabase()
  const port = Number(process.env.PORT || 5000)
  const server = app.listen(port, () => {
    console.log(`SkillSet AI API listening on http://localhost:${port}`)
  })
  const shutdown = async () => {
    server.close(async () => {
      await require('mongoose').disconnect()
      process.exit(0)
    })
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Unable to start SkillSet AI API:', error.message)
    process.exitCode = 1
  })
}

module.exports = { start }
