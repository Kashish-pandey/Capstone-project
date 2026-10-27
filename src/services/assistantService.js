import api from './api'

export const assistantService = {
  sendMessage: (message, conversationId) => api.post('/assistant/messages', { message, conversationId }).then(({ data }) => data),
}
