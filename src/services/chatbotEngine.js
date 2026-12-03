import { competencies, courses, flashcardSubjects, learner, questions } from '../data/demoData'
import { assistantService } from './assistantService'

function formatGapSummary() {
  const topGaps = [...competencies]
    .map((c) => ({ ...c, gap: Math.max(0, c.target - c.score) }))
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 4)

  const lines = topGaps.map(
    (g, i) => `${i + 1}. **${g.name}** (${g.domain}): ${g.score}% → Target ${g.target}% (Gap: -${g.gap} pts)`
  )

  return {
    text: `Here are your top priority skill gaps, ${learner.name.split(' ')[0]}:\n\n${lines.join('\n')}\n\nFocusing on **Python for Official Statistics** and **Survey Sampling: Concepts & Practice** will close your largest gaps fastest.`,
    actions: [
      { label: 'View Skill Gaps', to: '/skill-gaps' },
      { label: 'Browse Courses', to: '/courses' },
    ],
  }
}

function formatCourseRecommendations(query) {
  const q = query.toLowerCase()
  const matched = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.domain.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
  )
  const list = (matched.length > 0 ? matched : courses.filter((c) => c.progress < 100)).slice(0, 3)

  const lines = list.map(
    (c) => `• **${c.title}** (${c.provider} · ${c.hours}h · ${c.level}) — ${c.progress > 0 ? `${c.progress}% done` : c.tag}`
  )

  return {
    text: `Recommended courses for you:\n\n${lines.join('\n')}`,
    actions: [
      { label: 'Open Course Catalogue', to: '/courses' },
      { label: 'View Learning Pathways', to: '/learning-pathways' },
    ],
  }
}

function searchFlashcardsAndConcepts(query) {
  const words = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !['what', 'how', 'when', 'does', 'the', 'and', 'for', 'with', 'explain', 'give', 'tell', 'about', 'from'].includes(w))

  if (words.length === 0) return null

  let bestMatch = null
  let bestScore = 0

  for (const subj of flashcardSubjects) {
    for (const card of subj.cards) {
      const hay = `${subj.name} ${card.topic} ${card.front} ${card.back}`.toLowerCase()
      let score = 0
      for (const w of words) {
        if (hay.includes(w)) score += 1
      }
      if (score > bestScore) {
        bestScore = score
        bestMatch = { subject: subj.name, card }
      }
    }
  }

  if (bestMatch && bestScore >= 1) {
    return {
      text: `**${bestMatch.subject} · ${bestMatch.card.topic}**\n\n**Question:** ${bestMatch.card.front}\n\n**Answer & Key Takeaway:** ${bestMatch.card.back}`,
      actions: [
        { label: 'Practice Flashcards', to: '/dashboard' },
        { label: 'Generate 5-Q Quiz', to: `/quiz-studio?topic=${encodeURIComponent(bestMatch.card.topic)}&count=5` },
      ],
    }
  }

  return null
}

function generateLocalReply(message, pathname = '/dashboard') {
  const q = message.toLowerCase().trim()

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      text: `Hello ${learner.name.split(' ')[0]}! I'm your **SkillSet AI Copilot**. I can help you:\n\n• Analyze your **skill gaps & competency scores**\n• Build an **exam study plan** or recommend courses\n• Revise **Physics (Class 12), Chemistry, Maths, Python, SQL, or Statistics** concepts\n• Launch custom **AI quizzes** in Quiz Studio`,
      actions: [
        { label: 'Check My Skill Gaps', to: '/skill-gaps' },
        { label: 'Open Quiz Studio', to: '/quiz-studio' },
      ],
    }
  }

  if (q.includes('gap') || q.includes('weak') || q.includes('score') || q.includes('competenc')) {
    return formatGapSummary()
  }

  if (q.includes('study plan') || q.includes('exam') || q.includes('schedule') || q.includes('days')) {
    return {
      text: `You can configure your exact exam countdown in the **Study Planner** on the Dashboard:\n\n1. Choose **1–7 days left** for your exam.\n2. Set a **Daily hour cap** (e.g., 2–3 hrs/day) to enable **Must-Pass mode** if time is tight.\n3. Check off days as you go, or click **Reschedule** if you miss a day.`,
      actions: [{ label: 'Go to Study Planner', to: '/dashboard' }],
    }
  }

  if (q.includes('course') || q.includes('learn') || q.includes('recommend')) {
    return formatCourseRecommendations(q)
  }

  if (q.includes('quiz') || q.includes('test') || q.includes('practice') || q.includes('assessment')) {
    const sample = questions[0]
    return {
      text: `Here’s a quick practice check:\n\n**Q:** ${sample.prompt}\n**Answer:** ${sample.options[sample.answer]}\n*${sample.explanation}*\n\nWant a full 5-question quiz on any topic or uploaded notes?`,
      actions: [
        { label: 'Open Assessments', to: '/assessments' },
        { label: 'Create Custom Quiz', to: '/quiz-studio' },
      ],
    }
  }

  const conceptHit = searchFlashcardsAndConcepts(q)
  if (conceptHit) return conceptHit

  const pageHint = pathname.includes('quiz')
    ? 'You can upload a PDF, DOCX, PPTX, or TXT file in Quiz Studio to auto-generate questions.'
    : pathname.includes('courses')
      ? 'You can filter courses by domain, provider, difficulty, and duration.'
      : 'Ask me about **your skill gaps**, **exam study planning**, **Physics/Chemistry/Maths formulas**, or **Python & SQL** concepts.'

  return {
    text: `I’m ready to help with your learning workflow. ${pageHint}`,
    actions: [
      { label: 'Analyze Skill Gaps', to: '/skill-gaps' },
      { label: 'Recommended Courses', to: '/courses' },
    ],
  }
}

export async function askChatbot(message, { conversationId, pathname } = {}) {
  try {
    const data = await assistantService.sendMessage(message, conversationId)
    if (data?.reply) {
      return {
        text: data.reply,
        source: 'live-api',
        actions: Array.isArray(data.actions) ? data.actions : [],
      }
    }
  } catch {
    // Backend API not connected; fall back to local data-grounded copilot.
  }

  await new Promise((resolve) => setTimeout(resolve, 350))
  const local = generateLocalReply(message, pathname)
  return {
    ...local,
    source: 'smart-copilot',
  }
}
