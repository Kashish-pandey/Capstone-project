import { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import PageHeader from '../../components/common/PageHeader'
import Spinner from '../../components/common/Spinner'
import { fetchAssistantConversation, sendAssistantMessage } from '../../services/assistantService'

const SUGGESTIONS = [
  'How should I close my Python competency gap?',
  'Explain design weights in household surveys.',
  'What is a responsible next course after sampling basics?',
]

export default function LearningAssistantPage() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [conversationId, setConversationId] = useState(null)

  useEffect(() => {
    const storedId = sessionStorage.getItem('skillset_assistant_conversation_id')
    if (!storedId) return
    fetchAssistantConversation(storedId).then((result) => {
      if (result.error) {
        setError(result.error.message)
        return
      }
      setConversationId(result.data.id)
      setMessages(result.data.messages)
    })
  }, [])

  async function send(text) {
    const content = text.trim()
    if (!content) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setLoading(true)
    setError('')
    const result = await sendAssistantMessage(next, conversationId)
    setLoading(false)
    if (result.error) {
      setError(result.error.message)
      return
    }
    setConversationId(result.conversationId)
    sessionStorage.setItem('skillset_assistant_conversation_id', result.conversationId)
    setMessages([...next, { role: 'assistant', content: result.reply }])
  }

  function copyLast() {
    const last = [...messages].reverse().find((m) => m.role === 'assistant')
    if (last) navigator.clipboard.writeText(last.content)
  }

  return (
    <div>
      <PageHeader
        title="AI Learning Assistant"
        description="Ask learning-related questions and get answers from the configured server-side AI provider."
      />
      <Card className="flex min-h-[480px] flex-col">
        <div className="mb-3 flex gap-2">
          <Button variant="secondary" onClick={() => {
            setMessages([])
            setError('')
            setConversationId(null)
            sessionStorage.removeItem('skillset_assistant_conversation_id')
          }}>
            New conversation
          </Button>
          <Button variant="secondary" disabled={!messages.some((m) => m.role === 'assistant')} onClick={copyLast}>
            Copy response
          </Button>
        </div>
        <div className="flex-1 space-y-3 overflow-auto rounded-md bg-page p-3">
          {messages.length === 0 ? (
            <p className="text-sm text-muted">No messages yet. Suggested prompts:</p>
          ) : null}
          {messages.map((m, i) => (
            <div key={i} className={`max-w-[85%] rounded-md px-3 py-2 text-sm ${m.role === 'user' ? 'ml-auto bg-navy text-white' : 'bg-white border border-line'}`}>
              {m.content}
            </div>
          ))}
          {loading ? <Spinner label="Waiting for assistant" /> : null}
          {error ? <p className="rounded-md border border-danger/30 bg-white px-3 py-2 text-sm text-danger">{error}</p> : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" className="rounded-md border border-line px-2 py-1 text-xs" onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
        >
          <label className="sr-only" htmlFor="assistant-input">
            Message
          </label>
          <input
            id="assistant-input"
            className="flex-1 rounded-md border border-line px-3 py-2 text-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a competency or course"
          />
          <Button type="submit">Send</Button>
        </form>
      </Card>
    </div>
  )
}
