require('dotenv').config()

const bcrypt = require('bcryptjs')
const mongoose = require('mongoose')
const connectDatabase = require('../config/db')
const User = require('../models/User')
const Competency = require('../models/Competency')
const Course = require('../models/Course')
const LearningPath = require('../models/LearningPath')
const Assessment = require('../models/Assessment')

const competencies = [
  ['c-survey-design', 'Survey Design', 'Statistical', 'Questionnaire design, frame construction, and field operations planning.', 80],
  ['c-sampling', 'Sampling', 'Statistical', 'Probability sampling, design weights, and variance estimation.', 85],
  ['c-national-accounts', 'National Accounts', 'Statistical', 'SNA concepts and GDP compilation.', 80],
  ['c-price', 'Price Statistics', 'Statistical', 'CPI/WPI construction, item baskets, and quality adjustment.', 80],
  ['c-python', 'Python', 'Technical', 'Python for statistical analysis, data cleaning, and reproducible notebooks.', 80],
  ['c-r', 'R', 'Technical', 'Survey packages, modelling, and official-statistics workflows in R.', 80],
  ['c-sql', 'SQL', 'Technical', 'Relational querying, aggregation, and data validation.', 80],
  ['c-viz', 'Data Visualization', 'Technical', 'Statistical charts, dashboards, and responsible visual communication.', 80],
  ['c-aiml', 'AI/ML', 'Technical', 'Supervised learning, model risk, and responsible AI use.', 70],
  ['c-cyber', 'Cybersecurity', 'Digital Governance', 'Threat awareness, access control, and secure handling of systems.', 75],
  ['c-privacy', 'Data Privacy', 'Digital Governance', 'Anonymisation, lawful handling, and disclosure control.', 80],
  ['c-leadership', 'Leadership', 'Behavioural and Managerial', 'Leading teams and coordinating statistical work.', 82],
  ['c-communication', 'Communication', 'Behavioural and Managerial', 'Briefing non-specialists and stakeholder workshops.', 80],
  ['c-ethics', 'Ethics', 'Behavioural and Managerial', 'Professional independence, confidentiality, and impartial dissemination.', 80],
]

const courseData = [
  {
    slug: 'course-python-nso',
    title: 'Python for Official Statistics',
    provider: 'NSSTA Recommended Training',
    domain: 'Technical',
    difficulty: 'Intermediate',
    durationHours: 18,
    description: 'Hands-on Python for survey microdata cleaning, grouping, and reproducible analysis notebooks.',
    reason: 'Addresses a programming competency gap.',
    skills: ['Python', 'Data Visualization'],
    recommended: true,
  },
  {
    slug: 'course-sampling',
    title: 'Sampling Techniques for Household Surveys',
    provider: 'NSSTA Recommended Training',
    domain: 'Statistical',
    difficulty: 'Advanced',
    durationHours: 24,
    description: 'Stratification, clustering, and design-based estimation used in national sample surveys.',
    reason: 'Supports survey sampling competency development.',
    skills: ['Sampling', 'Survey Design'],
    recommended: true,
  },
  {
    slug: 'course-viz',
    title: 'Statistical Data Visualization',
    provider: 'Internal Learning Resource',
    domain: 'Technical',
    difficulty: 'Beginner',
    durationHours: 8,
    description: 'Chart choice, colour, and annotation for official statistical products.',
    reason: 'Supports data communication and visualization.',
    skills: ['Data Visualization', 'Communication'],
    recommended: true,
  },
  {
    slug: 'course-cyber',
    title: 'Cybersecurity Essentials for Government Officials',
    provider: 'iGOT Karmayogi',
    domain: 'Digital Governance',
    difficulty: 'Beginner',
    durationHours: 6,
    description: 'Phishing, access hygiene, and incident reporting in government digital workplaces.',
    reason: 'Supports cybersecurity awareness.',
    skills: ['Cybersecurity'],
    recommended: true,
  },
  {
    slug: 'course-sna',
    title: 'System of National Accounts — Core Concepts',
    provider: 'NSSTA Recommended Training',
    domain: 'Statistical',
    difficulty: 'Intermediate',
    durationHours: 20,
    description: 'SNA concepts relevant to national accounts compilation.',
    skills: ['National Accounts'],
    recommended: false,
  },
  {
    slug: 'course-privacy',
    title: 'Data Protection in Statistical Work',
    provider: 'Internal Learning Resource',
    domain: 'Digital Governance',
    difficulty: 'Intermediate',
    durationHours: 10,
    description: 'Confidentiality, anonymisation, and lawful processing of unit-level data.',
    skills: ['Data Privacy'],
    recommended: false,
  },
  {
    slug: 'course-ai',
    title: 'Responsible AI for Official Statistics',
    provider: 'Internal Learning Resource',
    domain: 'Technical',
    difficulty: 'Beginner',
    durationHours: 8,
    description: 'Use cases, limitations, and model governance for statistical offices.',
    skills: ['AI/ML'],
    recommended: true,
  },
]

const questionSet = {
  sampling: [
    { id: 'q1', text: 'What is a primary purpose of stratification?', options: ['Reduce travel only', 'Improve precision for a given sample size', 'Remove the need for weights', 'Guarantee equal selection probabilities'], correctIndex: 1, explanation: 'Stratification can improve precision by grouping similar units.', difficulty: 'Intermediate' },
    { id: 'q2', text: 'Design weights typically compensate for:', options: ['Unequal selection probabilities', 'Chart colours', 'Dashboard filters', 'Server response times'], correctIndex: 0, explanation: 'Base weights are related to inverse selection probabilities.', difficulty: 'Beginner' },
    { id: 'q3', text: 'Why can cluster sampling increase variance?', options: ['Clusters exceed population size', 'Units in a cluster can be similar', 'Weights cannot be computed', 'Frames are unnecessary'], correctIndex: 1, explanation: 'Within-cluster similarity reduces independent information.', difficulty: 'Intermediate' },
  ],
  python: [
    { id: 'p1', text: 'Which pandas method commonly computes grouped summaries?', options: ['merge()', 'groupby()', 'read_csv()', 'astype()'], correctIndex: 1, explanation: 'groupby() groups rows and supports aggregation.', difficulty: 'Beginner' },
    { id: 'p2', text: 'Why set random seeds in a reproducible analysis?', options: ['Repeat stochastic steps', 'Increase RAM', 'Hide source data', 'Skip validation'], correctIndex: 0, explanation: 'Seeds make random operations repeatable.', difficulty: 'Beginner' },
    { id: 'p3', text: 'A data dictionary documents:', options: ['Passwords', 'Variables, codes, and missing-value conventions', 'Model API keys', 'Sampling weights only'], correctIndex: 1, explanation: 'A codebook explains the structure and meaning of fields.', difficulty: 'Beginner' },
  ],
  cyber: [
    { id: 'c1', text: 'An unexpected email asks you to confirm your password. What is safest?', options: ['Reply with password', 'Click the link', 'Do not click and report through the official channel', 'Forward publicly'], correctIndex: 2, explanation: 'Treat unsolicited credential requests as suspicious.', difficulty: 'Beginner' },
    { id: 'c2', text: 'Why avoid sharing unit-level data through public links?', options: ['Confidentiality and access-control risk', 'Charts render slowly', 'Python cannot read it', 'Sample size changes'], correctIndex: 0, explanation: 'Confidential microdata requires approved protected channels.', difficulty: 'Beginner' },
    { id: 'c3', text: 'A strong account practice is:', options: ['Reuse passwords', 'Use unique credentials and available MFA', 'Write passwords on a monitor', 'Disable timeouts'], correctIndex: 1, explanation: 'Unique credentials and MFA reduce account takeover risk.', difficulty: 'Beginner' },
  ],
}

async function seed() {
  if (!process.env.SEED_ADMIN_EMAIL || !process.env.SEED_ADMIN_PASSWORD) {
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before seeding')
  }
  if (!process.env.SEED_LEARNER_PASSWORD) {
    throw new Error('Set SEED_LEARNER_PASSWORD before seeding sample learner accounts')
  }
  if (process.env.SEED_ADMIN_PASSWORD.length < 12 || process.env.SEED_LEARNER_PASSWORD.length < 12) {
    throw new Error('Seed passwords must contain at least 12 characters')
  }
  await connectDatabase()
  const competencyDocs = []
  for (const [slug, name, domain, description, targetScore] of competencies) {
    competencyDocs.push(await Competency.findOneAndUpdate(
      { slug },
      { $set: { name, domain, description, targetScore, active: true } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    ))
  }
  const competencyByName = new Map(competencyDocs.map((item) => [item.name, item]))

  const courseDocs = []
  for (const data of courseData) {
    const course = await Course.findOneAndUpdate(
      { slug: data.slug },
      {
        $set: {
          title: data.title,
          provider: data.provider,
          domain: data.domain,
          category: data.domain,
          difficulty: data.difficulty,
          durationHours: data.durationHours,
          description: data.description,
          reason: data.reason || '',
          competencies: data.skills.map((name) => competencyByName.get(name)._id),
          status: 'available',
          recommended: data.recommended,
          active: true,
          demo: true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    )
    courseDocs.push(course)
  }
  const courseBySlug = new Map(courseDocs.map((item) => [item.slug, item]))
  const pathways = [
    {
      slug: 'path-python-stats',
      title: 'Python for Statistical Analysis',
      domain: 'Technical',
      difficulty: 'Intermediate',
      provider: 'NSSTA Recommended Training',
      durationHours: 32,
      goal: 'Build practical Python competency through sequenced lessons and an assessment.',
      competencies: ['Python', 'Data Visualization'],
      prerequisites: ['Basic spreadsheet analysis', 'Introductory statistics'],
      courseSlugs: ['course-python-nso', 'course-viz'],
      milestones: [{ id: 'm1', label: 'Foundations', done: false }, { id: 'm2', label: 'Applied analysis', done: false }],
      nextAction: 'Start Python for Official Statistics',
    },
    {
      slug: 'path-sampling',
      title: 'Survey Sampling Pathway',
      domain: 'Statistical',
      difficulty: 'Advanced',
      provider: 'NSSTA Recommended Training',
      durationHours: 24,
      goal: 'Strengthen design-based sampling used in household and establishment surveys.',
      competencies: ['Sampling', 'Survey Design'],
      prerequisites: ['Introductory probability'],
      courseSlugs: ['course-sampling'],
      milestones: [{ id: 'm1', label: 'Design concepts', done: false }, { id: 'm2', label: 'Variance estimation', done: false }],
      nextAction: 'Start Sampling Techniques for Household Surveys',
    },
    {
      slug: 'path-cyber',
      title: 'Cybersecurity Awareness Pathway',
      domain: 'Digital Governance',
      difficulty: 'Beginner',
      provider: 'Internal Learning Resource',
      durationHours: 6,
      goal: 'Meet a baseline for secure handling of statistical systems.',
      competencies: ['Cybersecurity', 'Data Privacy'],
      prerequisites: ['Workplace account'],
      courseSlugs: ['course-cyber', 'course-privacy'],
      milestones: [{ id: 'm1', label: 'Awareness module', done: false }],
      nextAction: 'Review cybersecurity essentials',
    },
  ]
  const pathwayDocs = []
  for (const path of pathways) {
    pathwayDocs.push(await LearningPath.findOneAndUpdate(
      { slug: path.slug },
      {
        $set: {
          ...path,
          courses: path.courseSlugs.map((slug) => courseBySlug.get(slug)._id),
          sequence: path.courseSlugs.map((slug) => ({ id: slug, title: courseBySlug.get(slug).title, status: 'upcoming' })),
          active: true,
          demo: true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    ))
  }

  const assessments = [
    { slug: 'assess-sampling-basics', title: 'Survey Sampling — Knowledge Check', domain: 'Statistical', durationMinutes: 20, difficulty: 'Intermediate', competency: 'Sampling', questions: questionSet.sampling },
    { slug: 'assess-python-intro', title: 'Python for Statistical Analysis — Quiz', domain: 'Technical', durationMinutes: 15, difficulty: 'Beginner', competency: 'Python', questions: questionSet.python },
    { slug: 'assess-cyber', title: 'Cybersecurity Awareness Check', domain: 'Digital Governance', durationMinutes: 10, difficulty: 'Beginner', competency: 'Cybersecurity', questions: questionSet.cyber },
  ]
  for (const item of assessments) {
    await Assessment.findOneAndUpdate(
      { slug: item.slug },
      {
        $set: {
          ...item,
          competency: competencyByName.get(item.competency)._id,
          status: 'available',
          allowRetry: true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    )
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL.toLowerCase()
  const adminPasswordHash = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD, 12)
  await User.findOneAndUpdate(
    { email: adminEmail },
    {
      $set: {
        name: process.env.SEED_ADMIN_NAME || 'SkillSet AI Administrator',
        passwordHash: adminPasswordHash,
        role: 'admin',
        demoData: false,
        department: process.env.SEED_ADMIN_DEPARTMENT || 'Programme Administration',
        active: true,
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  )

  const learnerPasswordHash = await bcrypt.hash(process.env.SEED_LEARNER_PASSWORD, 12)
  const sampleLearners = [
    { name: 'Anita Sharma', email: 'anita.sharma@demo.skillsetai.local', department: 'National Statistical Office', designation: 'Deputy Director', scores: { Python: 48, Sampling: 52, 'Data Visualization': 57, Cybersecurity: 49, 'Survey Design': 74 } },
    { name: 'Farhan Qureshi', email: 'farhan.q@demo.skillsetai.local', department: 'Ministry of Statistics and Programme Implementation', designation: 'Assistant Director', scores: { Python: 62, Sampling: 68, 'Data Visualization': 71, Cybersecurity: 70, 'Survey Design': 68 } },
    { name: 'Meera Iyer', email: 'meera.iyer@demo.skillsetai.local', department: 'Labour Bureau', designation: 'Joint Director', scores: { Python: 78, Sampling: 81, 'Data Visualization': 83, Cybersecurity: 79, 'Survey Design': 82 } },
  ]
  for (const learner of sampleLearners) {
    const learnerCompetencies = competencyDocs.map((competency) => {
      const currentScore = learner.scores[competency.name] || 55
      return {
        competency: competency._id,
        currentScore,
        targetScore: competency.targetScore,
        history: [{ score: currentScore, source: 'initial' }],
        lastAssessed: new Date(),
      }
    })
    await User.findOneAndUpdate(
      { email: learner.email },
      {
        $set: {
          name: learner.name,
          passwordHash: learnerPasswordHash,
          role: 'learner',
          demoData: true,
          department: learner.department,
          designation: learner.designation,
          active: true,
          competencies: learnerCompetencies,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    )
  }

  console.log(`Seeded ${competencyDocs.length} competencies, ${courseDocs.length} courses, ${pathwayDocs.length} pathways, ${assessments.length} assessments, and sample accounts.`)
  await mongoose.disconnect()
}

seed().catch(async (error) => {
  console.error('Database seeding failed:', error.message)
  await mongoose.disconnect()
  process.exitCode = 1
})
