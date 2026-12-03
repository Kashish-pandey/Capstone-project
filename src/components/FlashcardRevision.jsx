import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight, Layers, RotateCw, Shuffle, Sparkles } from 'lucide-react'
import { flashcardSubjects } from '../data/demoData'
import { Badge, ProgressBar } from './Common'

const STORAGE_KEY = 'skillset_flashcards_mastered_v1'

export default function FlashcardRevision() {
  const [subjectId, setSubjectId] = useState(flashcardSubjects[0].id)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [reviewOnly, setReviewOnly] = useState(false)
  const [shuffleSeed, setShuffleSeed] = useState(0)
  const [masteredIds, setMasteredIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds))
    } catch {
      // ignore storage errors
    }
  }, [masteredIds])

  const activeSubject = useMemo(
    () => flashcardSubjects.find((s) => s.id === subjectId) || flashcardSubjects[0],
    [subjectId]
  )

  const deck = useMemo(() => {
    let cards = activeSubject.cards
    if (reviewOnly) {
      cards = cards.filter((c) => !masteredIds.includes(c.id))
    }
    if (shuffleSeed > 0) {
      cards = [...cards].sort((a, b) => {
        const hashA = (a.id.charCodeAt(a.id.length - 1) + shuffleSeed * 7) % 13
        const hashB = (b.id.charCodeAt(b.id.length - 1) + shuffleSeed * 7) % 13
        return hashA - hashB
      })
    }
    return cards
  }, [activeSubject, reviewOnly, masteredIds, shuffleSeed])

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0
  const currentCard = deck[safeIndex]
  const masteredInSubject = activeSubject.cards.filter((c) => masteredIds.includes(c.id)).length
  const masteryPct = Math.round((masteredInSubject / activeSubject.cards.length) * 100)

  const selectSubject = (id) => {
    setSubjectId(id)
    setIndex(0)
    setFlipped(false)
    setReviewOnly(false)
  }

  const go = (delta) => {
    if (deck.length === 0) return
    setFlipped(false)
    setIndex((prev) => (prev + delta + deck.length) % deck.length)
  }

  const markCard = (isMastered) => {
    if (!currentCard) return
    setMasteredIds((prev) => {
      if (isMastered) return prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]
      return prev.filter((id) => id !== currentCard.id)
    })
    setFlipped(false)
    if (deck.length > 1) {
      setIndex((prev) => (prev + 1) % deck.length)
    }
  }

  return (
    <section className="panel flashcard-panel" aria-label="Flashcard Revision">
      <div className="panel-heading flashcard-header">
        <div>
          <div className="eyebrow">ACTIVE RECALL · FLASHCARD REVISION</div>
          <h2>Subject flashcards</h2>
          <p>Flip cards to revise key formulas and concepts by subject, starting with Physics (Class 12) demo.</p>
        </div>
        <div className="flashcard-header-actions">
          <Badge tone="blue">{activeSubject.level}</Badge>
          <button
            type="button"
            className="button button-secondary button-sm"
            onClick={() => {
              setShuffleSeed((s) => s + 1)
              setIndex(0)
              setFlipped(false)
            }}
          >
            <Shuffle size={13} /> Shuffle
          </button>
        </div>
      </div>

      <div className="flashcard-toolbar">
        <div className="flashcard-subjects" role="tablist" aria-label="Flashcard subjects">
          {flashcardSubjects.map((subj) => (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={subj.id === subjectId}
              className={`day-pill ${subj.id === subjectId ? 'active' : ''}`}
              onClick={() => selectSubject(subj.id)}
            >
              <Layers size={13} /> {subj.name}
            </button>
          ))}
        </div>

        <div className="flashcard-mastery-box">
          <div className="flashcard-mastery-top">
            <span><Sparkles size={13} /> <strong>{masteredInSubject}/{activeSubject.cards.length}</strong> mastered</span>
            <label className="flashcard-filter-toggle">
              <input
                type="checkbox"
                checked={reviewOnly}
                onChange={(e) => {
                  setReviewOnly(e.target.checked)
                  setIndex(0)
                  setFlipped(false)
                }}
              />
              Needs review only
            </label>
          </div>
          <ProgressBar value={masteryPct} tone="teal" label={`${masteryPct}% mastered`} />
        </div>
      </div>

      {deck.length === 0 ? (
        <div className="flashcard-empty">
          <CheckCircle2 size={28} />
          <strong>All cards in {activeSubject.name} are mastered!</strong>
          <p>Uncheck &ldquo;Needs review only&rdquo; to revise the full deck again.</p>
          <button type="button" className="button button-secondary button-sm" onClick={() => setReviewOnly(false)}>
            Show all cards
          </button>
        </div>
      ) : (
        <div className="flashcard-stage">
          <div
            role="button"
            tabIndex={0}
            className={`flashcard-card ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setFlipped((f) => !f)
              }
            }}
            aria-label={flipped ? 'Flashcard answer side. Click to show question.' : 'Flashcard question side. Click to show answer.'}
          >
            <div className="flashcard-card-top">
              <Badge tone={flipped ? 'teal' : 'neutral'}>
                {flipped ? 'Answer & Key Formula' : 'Question / Concept'}
              </Badge>
              <span className="flashcard-topic">{currentCard.topic}</span>
            </div>
            <div className="flashcard-card-body">
              <p>{flipped ? currentCard.back : currentCard.front}</p>
            </div>
            <div className="flashcard-card-hint">
              <RotateCw size={13} /> Click card to flip
              {masteredIds.includes(currentCard.id) && <Badge tone="teal">Mastered</Badge>}
            </div>
          </div>

          <div className="flashcard-controls">
            <div className="flashcard-nav">
              <button type="button" className="button button-secondary button-sm" onClick={() => go(-1)}>
                <ChevronLeft size={15} /> Previous
              </button>
              <span className="flashcard-counter">Card {safeIndex + 1} of {deck.length}</span>
              <button type="button" className="button button-secondary button-sm" onClick={() => go(1)}>
                Next <ChevronRight size={15} />
              </button>
            </div>
            <div className="flashcard-rate">
              <button type="button" className="button button-secondary button-sm" onClick={() => markCard(false)}>
                Need review
              </button>
              <button type="button" className="button button-primary button-sm" onClick={() => markCard(true)}>
                <CheckCircle2 size={14} /> Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
