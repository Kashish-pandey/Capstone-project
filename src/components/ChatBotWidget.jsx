import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight, Bot, Check, Copy, Maximize2, MessageSquareText, Minimize2,
  Send, Sparkles, ThumbsDown, ThumbsUp, Trash2, X,
} from 'lucide-react'
import { learner } from '../data/demoData'
import { askChatbot } from '../services/chatbotEngine'

const STORAGE_KEY = 'skillset_chatbot_history_v1'

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi ${learner.name.split(' ')[0]}! I’m your **SkillSet AI Copilot**. Ask me about your skill gaps, exam study plan, or any subject (Physics, Chemistry, Maths, Python, SQL, Statistics).`,
  actions: [
    { label: 'My Skill Gaps', to: '/skill-gaps' },
    { label: 'Study Planner', to: '/dashboard' },
  ],
}

function FormattedText({ text }) {
  const lines = String(text || '').split('\n')
  return (
    <div className="chatbot-rich-text">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="chatbot-spacer" />
        const parts = line.split(/(\*\*[^*]+\*\*)/g)
        return (
          <p key={i}>
            {parts.map((part, j) =>
              part.startsWith('**') && part.endsWith('**')
                ? <strong key={j}>{part.slice(2, -2)}</strong>
                : part
            )}
          </p>
        )
      })}
    </div>
  )
}

export default function ChatBotWidget() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [copiedId, setCopiedId] = useState(null)
  const [feedback, setFeedback] = useState({})
  const [messages, setMessages] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      return Array.isArray(saved) && saved.length > 0 ? saved : [INITIAL_MESSAGE]
    } catch {
      return [INITIAL_MESSAGE]
    }
  })

  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)))
    } catch {
      // ignore storage errors
    }
  }, [messages])

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const quickPrompts = useMemo(() => {
    if (pathname.includes('courses')) {
      return ['Recommend courses for my gaps', 'Which Python course should I take?', 'How many hours to finish?']
    }
    if (pathname.includes('assessments') || pathname.includes('quiz')) {
      return ['Give me a quick practice question', 'Explain Gauss’s Law', 'Explain p-value simply']
    }
    return ['What are my top skill gaps?', 'Help me plan for my exam', 'Explain Lenz’s Law (Physics 12)']
  }, [pathname])

  const sendMessage = async (rawText) => {
    const query = rawText.trim()
    if (!query || typing) return

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    const response = await askChatbot(query, { pathname })
    const botMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: response.text,
      actions: response.actions || [],
      source: response.source,
    }
    setMessages((prev) => [...prev, botMsg])
    setTyping(false)
  }

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE])
    setFeedback({})
  }

  return (
    <div className="chatbot-root">
      {open && (
        <section
          className={`chatbot-window ${expanded ? 'is-expanded' : ''}`}
          role="dialog"
          aria-label="SkillSet AI Copilot"
        >
          <header className="chatbot-header">
            <div className="chatbot-brand">
              <span className="chatbot-avatar"><Bot size={18} /></span>
              <div>
                <strong>SkillSet AI Copilot</strong>
                <small><span className="chatbot-online-dot" /> Online · Context-aware</small>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={() => { setOpen(false); navigate('/learning-assistant') }}
                title="Open full-page assistant"
                aria-label="Open full-page assistant"
              >
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={() => setExpanded((e) => !e)}
                title={expanded ? 'Compact view' : 'Expand view'}
                aria-label={expanded ? 'Compact view' : 'Expand view'}
              >
                {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={clearChat}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={() => setOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`chatbot-msg ${msg.role}`}>
                <div className="chatbot-bubble">
                  <FormattedText text={msg.text} />
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="chatbot-action-chips">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          className="chatbot-action-chip"
                          onClick={() => { setOpen(false); navigate(act.to) }}
                        >
                          {act.label} <ArrowUpRight size={12} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {msg.role === 'assistant' && msg.id !== 'welcome' && (
                  <div className="chatbot-msg-tools">
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.text)}
                      aria-label="Copy response"
                      title="Copy"
                    >
                      {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                    <button
                      type="button"
                      className={feedback[msg.id] === 'up' ? 'active' : ''}
                      onClick={() => setFeedback((f) => ({ ...f, [msg.id]: 'up' }))}
                      aria-label="Helpful"
                    >
                      <ThumbsUp size={12} />
                    </button>
                    <button
                      type="button"
                      className={feedback[msg.id] === 'down' ? 'active' : ''}
                      onClick={() => setFeedback((f) => ({ ...f, [msg.id]: 'down' }))}
                      aria-label="Not helpful"
                    >
                      <ThumbsDown size={12} />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="chatbot-msg assistant">
                <div className="chatbot-bubble chatbot-typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
          </div>

          <div className="chatbot-suggestions">
            {quickPrompts.map((p) => (
              <button key={p} type="button" onClick={() => sendMessage(p)}>
                <Sparkles size={11} /> {p}
              </button>
            ))}
          </div>

          <form
            className="chatbot-composer"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skill gaps, study plan, Physics, Python..."
              aria-label="Chat message"
            />
            <button type="submit" className="chatbot-send" disabled={!input.trim() || typing} aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`chatbot-launcher ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close AI Copilot' : 'Open AI Copilot'}
      >
        {open ? <X size={20} /> : <MessageSquareText size={20} />}
        {!open && <span>Ask SkillSet AI</span>}
      </button>
    </div>
  )
}
