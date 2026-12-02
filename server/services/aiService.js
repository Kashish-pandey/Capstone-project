const { getAiConfig } = require('../config/ai')
const HttpError = require('../utils/httpError')

async function complete(messages, options = {}) {
  const config = getAiConfig()
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs || config.timeoutMs)
  try {
    const isOllama = config.provider === 'ollama'
    const response = await fetch(
      isOllama ? `${config.baseUrl}/api/chat` : `${config.baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(isOllama ? {} : { Authorization: `Bearer ${config.apiKey}` }),
        },
        body: JSON.stringify(
          isOllama
            ? {
                model: config.model,
                messages,
                stream: false,
                format: options.json ? 'json' : undefined,
                options: { temperature: options.temperature ?? 0.2 },
              }
            : {
                model: config.model,
                messages,
                temperature: options.temperature ?? 0.2,
                ...(options.json ? { response_format: { type: 'json_object' } } : {}),
              },
        ),
        signal: controller.signal,
      },
    )
    if (!response.ok) {
      console.error(`AI provider returned HTTP ${response.status}`)
      throw new HttpError(502, 'ai_provider_error', 'The configured AI provider could not complete the request')
    }
    const body = await response.json()
    const content = isOllama ? body.message && body.message.content : body.choices && body.choices[0]?.message?.content
    if (typeof content !== 'string' || !content.trim()) {
      throw new HttpError(502, 'ai_invalid_response', 'The configured AI provider returned an empty response')
    }
    return content.trim()
  } catch (error) {
    if (error instanceof HttpError) throw error
    if (error.name === 'AbortError') throw new HttpError(504, 'timeout', 'The AI request timed out')
    console.error('AI provider connection failed:', error.message)
    throw new HttpError(503, 'ai_unavailable', 'The configured AI provider is unavailable')
  } finally {
    clearTimeout(timeout)
  }
}

module.exports = { complete }
