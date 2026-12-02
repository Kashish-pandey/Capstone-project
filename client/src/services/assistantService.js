import { api, FORCE_DEMO, normalizeError } from './api'

export async function fetchAssistantConversation(id) {
  try {
    const { data } = await api.get(`/assistant/conversations/${id}`)
    return { data, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error), source: 'api' }
  }
}

export async function sendAssistantMessage(messages, conversationId) {
  if (FORCE_DEMO) {
    return {
      error: {
        code: 'assistant_unavailable',
        message: 'The AI Learning Assistant is unavailable in offline demo mode. No generated answer was simulated.',
      },
    }
  }

  try {
    const { data } = await api.post('/assistant/messages', { messages, conversationId })
    return { reply: data.reply, conversationId: data.conversationId, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}
