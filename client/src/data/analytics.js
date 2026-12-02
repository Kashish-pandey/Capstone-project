export const LEARNER_PROGRESS = {
  overallPercent: 46,
  weeklyHours: [
    { week: 'W1', hours: 3 },
    { week: 'W2', hours: 5 },
    { week: 'W3', hours: 4 },
    { week: 'W4', hours: 7 },
    { week: 'W5', hours: 6 },
    { week: 'W6', hours: 8 },
  ],
  monthlyActivity: [
    { month: 'May', hours: 10, assessments: 1 },
    { month: 'Jun', hours: 14, assessments: 2 },
    { month: 'Jul', hours: 11, assessments: 1 },
    { month: 'Aug', hours: 18, assessments: 2 },
    { month: 'Sep', hours: 16, assessments: 3 },
    { month: 'Oct', hours: 21, assessments: 2 },
  ],
  assessmentPerformance: [
    { name: 'Cybersecurity', score: 80 },
    { name: 'National Accounts', score: 74 },
    { name: 'Python intro', score: 67 },
    { name: 'SDG metadata', score: 71 },
  ],
  competencyImprovements: [
    { name: 'Python', before: 36, after: 48 },
    { name: 'Visualization', before: 49, after: 57 },
    { name: 'Sampling', before: 47, after: 52 },
    { name: 'Cybersecurity', before: 40, after: 49 },
  ],
  goals: [
    { id: 'g1', label: 'Reach Python score 70', progress: 48, target: 70 },
    { id: 'g2', label: 'Complete sampling pathway', progress: 0, target: 100 },
    { id: 'g3', label: 'Finish visualization labs', progress: 70, target: 100 },
  ],
  achievements: [
    { id: 'ac1', label: 'First assessment submitted', earned: true },
    { id: 'ac2', label: '10 learning hours', earned: true },
    { id: 'ac3', label: 'Pathway completed', earned: false },
  ],
}

export const ADMIN_KPIS = {
  totalLearners: 186,
  activeLearners: 124,
  trainingCompletion: 61,
  averageCompetency: 69,
}

export const DEPARTMENT_COMPARISON = [
  { department: 'NSO', learners: 54, competency: 71, completion: 64 },
  { department: 'NSSO', learners: 41, competency: 66, completion: 58 },
  { department: 'CSO', learners: 33, competency: 73, completion: 70 },
  { department: 'Labour Bureau', learners: 28, competency: 68, completion: 55 },
  { department: 'MoSPI HQ', learners: 30, competency: 70, completion: 62 },
]

export const COMPETENCY_DISTRIBUTION = [
  { band: 'Foundational', count: 22 },
  { band: 'Developing', count: 61 },
  { band: 'Proficient', count: 78 },
  { band: 'Expert', count: 25 },
]

export const SKILL_SHORTAGES = [
  { skill: 'Python', gapAvg: 28, learners: 92 },
  { skill: 'Sampling', gapAvg: 24, learners: 71 },
  { skill: 'AI/ML', gapAvg: 31, learners: 104 },
  { skill: 'Cybersecurity', gapAvg: 22, learners: 88 },
  { skill: 'GIS', gapAvg: 26, learners: 49 },
]

export const TRAINING_EFFECTIVENESS = [
  { programme: 'Python for Official Statistics', pre: 44, post: 61, n: 38 },
  { programme: 'Sampling Techniques', pre: 51, post: 66, n: 24 },
  { programme: 'Cybersecurity Essentials', pre: 40, post: 58, n: 51 },
  { programme: 'SNA Core Concepts', pre: 58, post: 72, n: 19 },
]
