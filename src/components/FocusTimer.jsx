import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Coffee, Flame, Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { courses, flashcardSubjects, subjectNotes } from '../data/demoData'
import { Badge, ProgressBar } from './Common'

const STORAGE_KEY = 'skillset_focus_timer_v1'
const MODES = [
  { id: 'focus-25', label: 'Focus · 25m', minutes: 25, kind: 'focus' },
  { id: 'focus-50', label: 'Deep Work · 50m', minutes: 50, kind: 'focus' },
  { id: 'break-5', label: 'Break · 5m', minutes: 5, kind: 'break' },
]

export function getLoggedFocusMinutes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return typeof saved.totalMinutes === 'number' ? saved.totalMinutes : 0
  } catch {
    return 0
  }
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function FocusTimer({ onMinutesChange }) {
  const topics = useMemo(() => {
    const subjectNames = flashcardSubjects.map((s) => s.name)
    const courseNames = courses.filter((c) => c.progress < 100).map((c) => c.title)
    return [...subjectNames, ...courseNames]
  }, [])

  const [modeId, setModeId] = useState('focus-25')
  const [topic, setTopic] = useState(topics[0] || 'Physics (Class 12)')
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [history, setHistory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return Array.isArray(saved.sessions) ? saved.sessions : []
    } catch {
      return []
    }
  })
  const [totalMinutes, setTotalMinutes] = useState(() => getLoggedFocusMinutes())

  const activeMode = MODES.find((m) => m.id === modeId) || MODES[0]
  const totalSeconds = activeMode.minutes * 60
  const elapsedSeconds = Math.max(0, totalSeconds - secondsLeft)
  const progressPct = Math.round((elapsedSeconds / totalSeconds) * 100)
  const isFocusOverlayActive = running && activeMode.kind === 'focus'

  const activeNotes = useMemo(() => {
    if (subjectNotes[topic]) {
      return subjectNotes[topic]
    }
    const subj = flashcardSubjects.find((s) => s.name === topic)
    if (subj) {
      return subj.cards.map((c) => ({
        chapter: c.topic,
        points: [`Q: ${c.front}`, `Key takeaway: ${c.back}`],
      }))
    }
    const course = courses.find((c) => c.title === topic)
    if (course) {
      return [
        {
          chapter: `${course.domain} · ${course.level}`,
          points: [course.description, `Provider: ${course.provider} · Estimated duration: ${course.hours} hours`],
        },
      ]
    }
    return []
  }, [topic])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ totalMinutes, sessions: history.slice(0, 8) }))
    } catch {
      // ignore storage errors
    }
    onMinutesChange?.(totalMinutes)
  }, [totalMinutes, history, onMinutesChange])

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          if (activeMode.kind === 'focus') {
            setTotalMinutes((m) => m + activeMode.minutes)
            setHistory((h) => [
              {
                id: Date.now(),
                topic,
                minutes: activeMode.minutes,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
              ...h,
            ].slice(0, 8))
            setStatusMsg(`Completed ${activeMode.minutes} min focus session on ${topic}!`)
          } else {
            setStatusMsg('Break complete! Ready for your next focus session.')
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [running, activeMode, topic])

  const switchMode = (newMode) => {
    setRunning(false)
    setModeId(newMode.id)
    setSecondsLeft(newMode.minutes * 60)
    setStatusMsg('')
  }

  const handleReset = () => {
    setRunning(false)
    setSecondsLeft(activeMode.minutes * 60)
    setStatusMsg('')
  }

  const handleLogElapsed = () => {
    const logged = Math.max(1, Math.round(elapsedSeconds / 60))
    if (activeMode.kind !== 'focus' || elapsedSeconds < 10) return
    setRunning(false)
    setTotalMinutes((m) => m + logged)
    setHistory((h) => [
      {
        id: Date.now(),
        topic,
        minutes: logged,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...h,
    ].slice(0, 8))
    setSecondsLeft(activeMode.minutes * 60)
    setStatusMsg(`Logged ${logged} min on ${topic}.`)
  }

  return (
    <section className="panel focus-timer-panel" aria-label="Focus Timer">
      <div className="panel-heading focus-timer-header">
        <div>
          <div className="eyebrow">DEEP WORK · POMODORO LOGGER</div>
          <h2>Focus timer</h2>
          <p>Time your study sessions and automatically log focus minutes to your Learning hours.</p>
        </div>
        <div className="focus-timer-badges">
          <Badge tone="teal"><Flame size={12} /> {totalMinutes} min logged</Badge>
          <Badge tone={activeMode.kind === 'focus' ? 'blue' : 'neutral'}>
            {activeMode.kind === 'focus' ? 'Study mode' : 'Break mode'}
          </Badge>
        </div>
      </div>

      <div className="focus-timer-grid">
        <div className="focus-timer-main">
          <div className="focus-mode-pills" role="group" aria-label="Timer presets">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`day-pill ${modeId === m.id ? 'active' : ''}`}
                onClick={() => switchMode(m)}
              >
                {m.kind === 'break' ? <Coffee size={13} /> : <Timer size={13} />} {m.label}
              </button>
            ))}
          </div>

          <label className="focus-topic-select">
            <span>Studying:</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Study topic">
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>

          <div className="focus-clock-box">
            <div className="focus-clock-time">{formatTime(secondsLeft)}</div>
            <ProgressBar value={progressPct} tone={activeMode.kind === 'focus' ? 'blue' : 'teal'} label={`${progressPct}% elapsed`} />
          </div>

          <div className="focus-actions">
            <button
              type="button"
              className="button button-primary button-sm"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(activeMode.minutes * 60)
                setStatusMsg('')
                setRunning((r) => !r)
              }}
            >
              {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {secondsLeft < totalSeconds && secondsLeft > 0 ? 'Resume' : 'Start focus'}</>}
            </button>
            <button type="button" className="button button-secondary button-sm" onClick={handleReset}>
              <RotateCcw size={14} /> Reset
            </button>
            {activeMode.kind === 'focus' && elapsedSeconds >= 10 && (
              <button type="button" className="button button-secondary button-sm" onClick={handleLogElapsed}>
                <CheckCircle2 size={14} /> Finish &amp; log
              </button>
            )}
          </div>

          {statusMsg && <div className="focus-status-banner" role="status">{statusMsg}</div>}
        </div>

        <div className="focus-history-box">
          <div className="focus-history-head">
            <strong>Recent logged sessions</strong>
            {history.length > 0 && (
              <button
                type="button"
                className="text-button"
                onClick={() => { setHistory([]); setTotalMinutes(0) }}
              >
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="focus-history-empty">No sessions logged yet today. Start a timer to track your study time.</p>
          ) : (
            <ul className="focus-history-list">
              {history.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.topic}</strong>
                    <small>{item.time}</small>
                  </div>
                  <Badge tone="teal">+{item.minutes}m</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {isFocusOverlayActive && (
        <div className="focus-overlay-backdrop" role="dialog" aria-modal="true" aria-label={`Focus mode: ${topic}`}>
          <div className="focus-overlay-card">
            <header className="focus-overlay-header">
              <div>
                <div className="eyebrow">DISTRACTION-FREE FOCUS MODE</div>
                <h2>{topic} — Study Notes</h2>
              </div>
              <div className="focus-overlay-timer-pill">
                <Timer size={16} />
                <strong>{formatTime(secondsLeft)}</strong>
              </div>
            </header>

            <ProgressBar value={progressPct} tone="blue" label={`${progressPct}% elapsed`} />

            <div className="focus-notes-scroll">
              {activeNotes.map((section) => (
                <article key={section.chapter} className="focus-note-section">
                  <h3>{section.chapter}</h3>
                  {section.summary && <p className="focus-note-summary">{section.summary}</p>}
                  <ul>
                    {section.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                  {section.examTip && (
                    <div className="focus-note-tip">
                      <strong>Exam Tip:</strong> {section.examTip}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <footer className="focus-overlay-footer">
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={() => setRunning(false)}
              >
                <Pause size={14} /> Pause &amp; exit blur
              </button>
              {elapsedSeconds >= 10 && (
                <button
                  type="button"
                  className="button button-primary button-sm"
                  onClick={handleLogElapsed}
                >
                  <CheckCircle2 size={14} /> Finish &amp; log session
                </button>
              )}
            </footer>
          </div>
        </div>
      )}
    </section>
  )
}
