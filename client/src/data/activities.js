export const ACTIVITIES = [
  {
    id: 'a1',
    type: 'assessment',
    title: 'Completed Cybersecurity Awareness Check',
    detail: 'Score 80% (demo result stored locally)',
    at: '2026-10-24T10:15:00+05:30',
  },
  {
    id: 'a2',
    type: 'course',
    title: 'Continued Python for Official Statistics',
    detail: 'Progress updated to 35% in demo storage',
    at: '2026-10-23T16:40:00+05:30',
  },
  {
    id: 'a3',
    type: 'quiz',
    title: 'Generated draft quiz from price-statistics notes',
    detail: '4 questions saved as a local draft — not published to a live engine',
    at: '2026-10-22T11:05:00+05:30',
  },
  {
    id: 'a4',
    type: 'competency',
    title: 'Competency profile refreshed',
    detail: 'Demonstration scores loaded for Deputy Director target bands',
    at: '2026-10-20T09:00:00+05:30',
  },
]

export const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Sampling pathway recommended',
    body: 'A skill-gap review flagged Survey Sampling below the target band.',
    at: '2026-10-25T08:30:00+05:30',
    read: false,
  },
  {
    id: 'n2',
    title: 'Quiz Studio is in demo mode',
    body: 'AI generation will use the documented contract once Yatharth’s engine is connected.',
    at: '2026-10-24T12:00:00+05:30',
    read: false,
  },
  {
    id: 'n3',
    title: 'NSSTA catalogue listings are sample records',
    body: 'Aditya’s iGOT/NSSTA integration is not live in this frontend build.',
    at: '2026-10-21T18:20:00+05:30',
    read: true,
  },
]

export const LEARNING_JOURNEY = [
  { id: 1, label: 'Assess Competencies', status: 'completed' },
  { id: 2, label: 'Identify Skill Gaps', status: 'completed' },
  { id: 3, label: 'Complete Training', status: 'current' },
  { id: 4, label: 'Retake Assessments', status: 'upcoming' },
  { id: 5, label: 'Review Improvement', status: 'upcoming' },
]

export const DASHBOARD_KPIS = {
  overallCompetency: 62,
  overallDelta: 4,
  skillGaps: 14,
  skillGapsDelta: -2,
  coursesCompleted: 3,
  coursesCompletedDelta: 1,
  learningHours: 27,
  learningHoursDelta: 5,
}
