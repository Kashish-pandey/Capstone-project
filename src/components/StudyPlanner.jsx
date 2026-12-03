import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, BookOpen, CalendarDays, Check, Clock3, MessageSquareText,
  RefreshCw, RotateCcw, ShieldAlert, Sparkles,
} from 'lucide-react'
import { courses } from '../data/demoData'
import { Badge, ProgressBar } from './Common'

const STORAGE_KEY = 'skillset_study_planner_v2'
const TAG_PRIORITY = { Priority: 0, Recommended: 1, Essential: 2, New: 3, Completed: 4 }
const CAP_OPTIONS = [
  { label: 'No daily cap', value: 0 },
  { label: '1.5 hrs / day', value: 1.5 },
  { label: '2 hrs / day', value: 2 },
  { label: '3 hrs / day', value: 3 },
  { label: '4 hrs / day', value: 4 },
  { label: '5 hrs / day', value: 5 },
]

function roundHalf(value) {
  return Math.max(0.5, Math.round(value * 2) / 2)
}

function distributeModules(modules, dayNumbers, maxDailyHours) {
  const count = dayNumbers.length
  if (count === 0) return []

  const totalHours = roundHalf(modules.reduce((sum, m) => sum + m.hours, 0))
  const targetDaily = maxDailyHours > 0
    ? Math.min(maxDailyHours, Math.max(0.5, totalHours / count))
    : totalHours / count

  const days = dayNumbers.map((dayNum) => ({
    day: dayNum,
    hours: 0,
    tasks: [],
  }))

  let dayIdx = 0
  const partCounts = {}

  for (const mod of modules) {
    let remaining = mod.hours
    while (remaining > 0.01) {
      const isLastDay = dayIdx === count - 1
      const currentDay = days[dayIdx]
      const capacityLeft = isLastDay
        ? remaining
        : Math.max(0.5, roundHalf(targetDaily - currentDay.hours))
      const chunk = isLastDay ? roundHalf(remaining) : Math.min(roundHalf(remaining), capacityLeft)

      partCounts[mod.id] = (partCounts[mod.id] || 0) + 1
      const partNumber = partCounts[mod.id]
      const needsSplit = chunk < mod.hours

      currentDay.tasks.push({
        id: `${mod.id}-p${partNumber}`,
        baseId: mod.id,
        title: needsSplit ? `${mod.title} (Part ${partNumber})` : mod.title,
        rawTitle: mod.title,
        domain: mod.domain,
        hours: chunk,
        kind: mod.kind,
      })
      currentDay.hours = roundHalf(currentDay.hours + chunk)
      remaining = Math.max(0, Number((remaining - chunk).toFixed(2)))

      if (!isLastDay && currentDay.hours >= targetDaily - 0.1) {
        dayIdx += 1
      }
    }
  }

  return days
}

function buildSyllabus(daysLeft, focusDomain, maxDailyHours) {
  const incomplete = courses
    .filter((c) => c.progress < 100 && (focusDomain === 'All domains' || c.domain === focusDomain))
    .sort((a, b) => (TAG_PRIORITY[a.tag] ?? 5) - (TAG_PRIORITY[b.tag] ?? 5))

  const allCourseModules = incomplete.map((course) => ({
    id: `course-${course.id}`,
    title: course.title,
    domain: course.domain,
    hours: roundHalf(course.hours * (1 - course.progress / 100)),
    kind: 'course',
  }))

  const examModule = {
    id: 'exam-mock-revision',
    title: 'Practice Assessment & Final Revision',
    domain: focusDomain === 'All domains' ? 'All Domains' : focusDomain,
    hours: 1,
    kind: 'assessment',
  }

  let selectedModules = [...allCourseModules]
  let trimmedCount = 0

  if (maxDailyHours > 0) {
    const budget = Math.max(1, daysLeft * maxDailyHours)
    const courseBudget = Math.max(0, budget - examModule.hours)
    const kept = []
    let used = 0

    for (const mod of allCourseModules) {
      if (used + mod.hours <= courseBudget) {
        kept.push(mod)
        used = roundHalf(used + mod.hours)
      } else {
        trimmedCount += 1
      }
    }
    selectedModules = kept
  }

  const modules = [...selectedModules, examModule]
  const dayNumbers = Array.from({ length: daysLeft }, (_, idx) => idx + 1)
  const days = distributeModules(modules, dayNumbers, maxDailyHours)
  const totalHours = roundHalf(modules.reduce((sum, m) => sum + m.hours, 0))

  return {
    days,
    totalHours,
    avgDaily: Number((totalHours / daysLeft).toFixed(1)),
    trimmedCount,
  }
}

export default function StudyPlanner() {
  const navigate = useNavigate()
  const [daysLeft, setDaysLeft] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return saved.daysLeft >= 1 && saved.daysLeft <= 7 ? saved.daysLeft : 5
    } catch {
      return 5
    }
  })
  const [maxDailyHours, setMaxDailyHours] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return typeof saved.maxDailyHours === 'number' ? saved.maxDailyHours : 0
    } catch {
      return 0
    }
  })
  const [focusDomain, setFocusDomain] = useState('All domains')
  const [completedDays, setCompletedDays] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return Array.isArray(saved.completedDays) ? saved.completedDays : []
    } catch {
      return []
    }
  })
  const [rebalancedDays, setRebalancedDays] = useState(null)
  const [rebalanceNotice, setRebalanceNotice] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ daysLeft, maxDailyHours, completedDays }))
    } catch {
      // ignore storage errors
    }
  }, [daysLeft, maxDailyHours, completedDays])

  const domainOptions = useMemo(
    () => ['All domains', ...new Set(courses.filter((c) => c.progress < 100).map((c) => c.domain))],
    []
  )

  const basePlan = useMemo(
    () => buildSyllabus(daysLeft, focusDomain, maxDailyHours),
    [daysLeft, focusDomain, maxDailyHours]
  )

  const days = rebalancedDays || basePlan.days
  const totalHours = roundHalf(days.reduce((sum, d) => sum + d.hours, 0))
  const avgDaily = Number((totalHours / days.length).toFixed(1))

  const doneCount = days.filter((d) => completedDays.includes(d.day)).length
  const completionPct = Math.round((doneCount / days.length) * 100)
  const paceTone = avgDaily > 4.5 ? 'warning' : avgDaily > 2.5 ? 'blue' : 'teal'
  const paceLabel = avgDaily > 4.5 ? 'Intensive pace' : avgDaily > 2.5 ? 'Balanced pace' : 'Light pace'

  const resetPlanState = () => {
    setCompletedDays([])
    setRebalancedDays(null)
    setRebalanceNotice('')
  }

  const toggleDay = (dayNumber) => {
    setCompletedDays((prev) =>
      prev.includes(dayNumber) ? prev.filter((d) => d !== dayNumber) : [...prev, dayNumber]
    )
  }

  const handleRescheduleRemaining = () => {
    const remainingDayNums = days.filter((d) => !completedDays.includes(d.day)).map((d) => d.day)
    if (remainingDayNums.length <= 1) return

    const pendingMap = new Map()
    for (const d of days) {
      if (completedDays.includes(d.day)) continue
      for (const t of d.tasks) {
        const key = t.baseId || t.id
        const existing = pendingMap.get(key)
        if (existing) {
          existing.hours = roundHalf(existing.hours + t.hours)
        } else {
          pendingMap.set(key, {
            id: key,
            title: t.rawTitle || t.title,
            domain: t.domain,
            hours: t.hours,
            kind: t.kind,
          })
        }
      }
    }

    const redistributed = distributeModules(Array.from(pendingMap.values()), remainingDayNums, maxDailyHours)
    const merged = days.map((d) => {
      if (completedDays.includes(d.day)) return d
      return redistributed.find((rd) => rd.day === d.day) || d
    })

    setRebalancedDays(merged)
    setRebalanceNotice(`Rebalanced ${pendingMap.size} remaining topics across ${remainingDayNums.length} open days.`)
  }

  return (
    <section className="panel study-planner-panel" aria-label="Study Planner">
      <div className="panel-heading study-planner-header">
        <div>
          <div className="eyebrow">EXAM COUNTDOWN · STUDY PLANNER</div>
          <h2>Study planner</h2>
          <p>Select how many days in the week are left for your exam to fit the syllabus into that timeframe.</p>
        </div>
        <div className="study-planner-meta">
          <Badge tone={paceTone}>{paceLabel} · ~{avgDaily} hrs/day</Badge>
          <select
            aria-label="Daily hour cap"
            value={maxDailyHours}
            onChange={(e) => {
              setMaxDailyHours(Number(e.target.value))
              resetPlanState()
            }}
          >
            {CAP_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <select
            aria-label="Filter syllabus domain"
            value={focusDomain}
            onChange={(e) => {
              setFocusDomain(e.target.value)
              resetPlanState()
            }}
          >
            {domainOptions.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {basePlan.trimmedCount > 0 && (
        <div className="study-must-pass-banner" role="status">
          <ShieldAlert size={16} />
          <span>
            <strong>Must-Pass mode active:</strong> Trimmed {basePlan.trimmedCount} lower-priority {basePlan.trimmedCount === 1 ? 'course' : 'courses'} to stay within your {maxDailyHours} hr/day cap.
          </span>
        </div>
      )}

      {rebalanceNotice && (
        <div className="study-rebalance-banner" role="status">
          <RefreshCw size={15} />
          <span>{rebalanceNotice}</span>
        </div>
      )}

      <div className="study-planner-controls">
        <div className="study-days-selector">
          <span className="study-days-label"><CalendarDays size={15} /> Days left for exam:</span>
          <div className="study-days-pills" role="group" aria-label="Days left in the week">
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <button
                key={d}
                type="button"
                className={`day-pill ${daysLeft === d ? 'active' : ''}`}
                onClick={() => {
                  setDaysLeft(d)
                  resetPlanState()
                }}
              >
                {d} {d === 1 ? 'day' : 'days'}
              </button>
            ))}
          </div>
        </div>

        <div className="study-planner-summary">
          <div className="study-summary-stats">
            <span><Clock3 size={14} /> <strong>{totalHours} hrs</strong> scheduled</span>
            <span><BookOpen size={14} /> <strong>{doneCount}/{days.length}</strong> days completed</span>
          </div>
          <div className="study-progress-row">
            <ProgressBar value={completionPct} tone="teal" label={`${completionPct}% of exam syllabus completed`} />
            {doneCount > 0 && doneCount < days.length && (
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={handleRescheduleRemaining}
                title="Redistribute unchecked tasks evenly across remaining days"
              >
                <RefreshCw size={13} /> Reschedule
              </button>
            )}
            {(doneCount > 0 || rebalancedDays) && (
              <button type="button" className="text-button" onClick={resetPlanState}>
                <RotateCcw size={13} /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="study-day-grid">
        {days.map((item) => {
          const isDone = completedDays.includes(item.day)
          const primaryTopic = item.tasks[0]?.rawTitle || item.tasks[0]?.title || 'Statistical Methods'
          const aiPrompt = `Summarize the key exam takeaways and practice tips for: ${item.tasks.map((t) => t.rawTitle || t.title).join(', ')}.`

          return (
            <article key={item.day} className={`study-day-card ${isDone ? 'done' : ''}`}>
              <div className="study-day-top">
                <button
                  type="button"
                  className={`study-day-check ${isDone ? 'checked' : ''}`}
                  onClick={() => toggleDay(item.day)}
                  aria-label={`Mark Day ${item.day} as ${isDone ? 'incomplete' : 'complete'}`}
                >
                  {isDone ? <Check size={13} /> : null}
                </button>
                <div className="study-day-title">
                  <strong>Day {item.day} {item.day === daysLeft ? '· Exam Eve' : ''}</strong>
                  <small>{item.hours} {item.hours === 1 ? 'hour' : 'hours'}</small>
                </div>
                <Badge tone={isDone ? 'teal' : 'neutral'}>{isDone ? 'Done' : 'Planned'}</Badge>
              </div>
              <ul className="study-task-list">
                {item.tasks.map((task) => (
                  <li key={task.id} className="study-task-item">
                    <div>
                      <span className="study-task-name">{task.title}</span>
                      <small>{task.domain}</small>
                    </div>
                    <span className="study-task-hours">{task.hours}h</span>
                  </li>
                ))}
              </ul>
              <div className="study-day-footer">
                <button
                  type="button"
                  className="study-mini-action"
                  onClick={() => navigate(`/quiz-studio?topic=${encodeURIComponent(primaryTopic)}&count=5`)}
                  title="Generate a 5-question revision quiz for this day"
                >
                  <Sparkles size={12} /> 5-Q Quiz
                </button>
                <button
                  type="button"
                  className="study-mini-action"
                  onClick={() => navigate(`/learning-assistant?prompt=${encodeURIComponent(aiPrompt)}`)}
                  title="Ask AI Learning Assistant about today's topics"
                >
                  <MessageSquareText size={12} /> Ask AI
                </button>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => navigate(item.tasks.some((t) => t.kind === 'assessment') ? '/assessments' : '/courses')}
                >
                  Open <ArrowRight size={13} />
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
