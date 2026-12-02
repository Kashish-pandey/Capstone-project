const HttpError = require('../utils/httpError')

function getAiConfig() {
  const provider = (process.env.AI_PROVIDER || 'ollama').toLowerCase()
  if (!['ollama', 'openai'].includes(provider)) {
    throw new HttpError(503, 'ai_not_configured', 'AI_PROVIDER must be "ollama" or "openai"')
  }
  if (provider === 'ollama' && !process.env.OLLAMA_MODEL) {
    throw new HttpError(503, 'ai_not_configured', 'OLLAMA_MODEL is required when AI_PROVIDER=ollama')
  }
  if (provider === 'openai' && (!process.env.OPENAI_API_KEY || !process.env.OPENAI_MODEL)) {
    throw new HttpError(503, 'ai_not_configured', 'OPENAI_API_KEY and OPENAI_MODEL are required when AI_PROVIDER=openai')
  }
  return {
    provider,
    baseUrl:
      provider === 'ollama'
        ? (process.env.OLLAMA_BASE_URL || 'http://localhost:11434').replace(/\/+$/, '')
        : 'https://api.openai.com/v1',
    model: provider === 'ollama' ? process.env.OLLAMA_MODEL : process.env.OPENAI_MODEL,
    apiKey: process.env.OPENAI_API_KEY,
    timeoutMs: Number(process.env.AI_TIMEOUT_MS || 90000),
  }
}

module.exports = { getAiConfig }
