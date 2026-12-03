import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BarChart3, BookOpen, Check, CheckCircle2, ClipboardCheck,
  ChevronLeft, ChevronRight, CircleHelp, Clock3, CloudUpload, FileText, Filter, Flag, GraduationCap,
  Headphones, Layers3, Lightbulb, ListChecks, LockKeyhole, Mail, MessageSquareText, Pencil, Play,
  Plus, Save, Search, Send, ShieldCheck, Sparkles, Target, Trash2, TrendingUp, Upload, Users, X,
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, PolarAngleAxis, PolarGrid,
  PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { activities, adminDepartmentData, assessmentScoreTrend, competencyDomains, competencies, courseCompletionTrend, courses, demoAssessments, demoUsers, learner, progressMonthly, questions } from '../data/demoData'
import { Badge, EmptyState, ErrorState, Modal, PageHeader, ProgressBar, SearchInput, StatCard } from '../components/Common'
import StudyPlanner from '../components/StudyPlanner'
import FlashcardRevision from '../components/FlashcardRevision'
import FocusTimer, { getLoggedFocusMinutes } from '../components/FocusTimer'
import { generateQuiz } from '../services/quizService'

const demoNotice = <div className="demo-notice"><span className="live-dot" /> Demonstration data <span>— sample values only; not an official assessment.</span></div>
const gapFor = (item) => Math.max(0, item.target - item.score)
const priorityFor = (gap) => gap >= 25 ? 'High' : gap >= 15 ? 'Medium' : 'Low'
const domains = ['All domains', 'Statistical', 'Technical', 'Digital Governance', 'Behavioural']

function CourseCard({ course, onView, isAdmin = false }) {
  return <article className="course-card">
    <div className="course-card-top"><Badge tone={course.provider.startsWith('NSSTA') ? 'teal' : course.provider.startsWith('iGOT') ? 'blue' : 'neutral'}>{course.provider}</Badge><Badge tone={course.tag === 'Priority' ? 'warning' : 'neutral'}>{course.tag}</Badge></div>
    <div className="course-symbol"><BookOpen size={19} /></div><h3>{course.title}</h3>
    <p>{course.description}</p>
    <div className="course-meta"><span><Layers3 size={14} />{course.domain}</span><span><Clock3 size={14} />{course.hours} hours</span><span><GraduationCap size={14} />{course.level}</span></div>
    {course.progress > 0 && course.progress < 100 && <div className="course-progress"><div className="row-between"><small>Your progress</small><small>{course.progress}%</small></div><ProgressBar value={course.progress} /></div>}
    <div className="course-card-actions"><button className="button button-secondary button-sm" onClick={() => onView(course)}>View details</button><button className="button button-primary button-sm" onClick={() => onView(course)}>{isAdmin ? 'Manage resource' : course.progress ? 'Continue learning' : 'Start learning'}<ArrowRight size={14} /></button></div>
  </article>
}

export function Dashboard() {
  const navigate = useNavigate()
  const [loggedMinutes, setLoggedMinutes] = useState(() => getLoggedFocusMinutes())
  const totalLearningHours = (42.5 + loggedMinutes / 60).toFixed(1)
  const priorities = competencies.map((c) => ({ ...c, gap: gapFor(c) })).sort((a, b) => b.gap - a.gap).slice(0, 4)
  const journey = ['Assess competencies', 'Address priority gaps', 'Complete recommended training', 'Retake assessment', 'Review improvement']
  return <div className="page-stack">
    <div className="dashboard-welcome">
      <div><div className="eyebrow">MONDAY, 27 OCTOBER 2025 <span className="welcome-divider">/</span> YOUR LEARNING OVERVIEW</div><h1>Good morning, Ananya <span className="greeting-wave">✦</span></h1><p>{learner.role} <span>·</span> {learner.department}</p></div>
      <button className="button button-secondary" onClick={() => navigate('/learning-pathways')}><Target size={16} /> View learning plan</button>
    </div>
    {demoNotice}
    <section className="stat-grid">
      <StatCard icon={Target} label="Overall competency score" value="67%" detail={<><span className="trend-up"><ArrowUpRight size={14} />+4 points</span> since baseline</>} tone="blue" />
      <StatCard icon={Flag} label="Identified skill gaps" value="10" detail={<><span className="text-warning">3 high priority</span> · across 4 domains</>} tone="amber" />
      <StatCard icon={BookOpen} label="Courses completed" value="6" detail={<>2 courses in progress</>} tone="teal" />
      <StatCard icon={Clock3} label="Learning hours" value={totalLearningHours} detail={loggedMinutes > 0 ? <><span className="trend-up">+{loggedMinutes} min</span> logged in Focus Timer</> : <>This financial year</>} tone="violet" />
    </section>
    <section className="dashboard-grid dashboard-grid-main">
      <article className="panel competency-chart-panel">
        <div className="panel-heading"><div><h2>Competency overview</h2><p>Current capability compared with your role target</p></div><button className="text-button" onClick={() => navigate('/competencies')}>View profile <ArrowRight size={14} /></button></div>
        <div className="chart-area radar-area"><ResponsiveContainer width="100%" height="100%"><RadarChart data={competencyDomains} outerRadius="72%">
          <PolarGrid stroke="#e4eaf1" /><PolarAngleAxis dataKey="name" tick={{ fill: '#66758a', fontSize: 11 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#92a0b1', fontSize: 9 }} axisLine={false} />
          <Radar name="Current score" dataKey="current" stroke="#1d5fa7" fill="#1d5fa7" fillOpacity={0.18} strokeWidth={2} />
          <Radar name="Role target" dataKey="target" stroke="#168c83" fill="#168c83" fillOpacity={0.04} strokeDasharray="5 4" />
          <Tooltip contentStyle={{ border: '1px solid #e1e8f0', borderRadius: 8, fontSize: 12 }} /><Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </RadarChart></ResponsiveContainer></div>
        <p className="chart-summary">Your strongest area is Communication &amp; Leadership. Programming &amp; Analytics is the clearest opportunity for focused learning.</p>
      </article>
      <article className="panel priority-panel">
        <div className="panel-heading"><div><h2>Priority skill gaps</h2><p>Focus areas based on your role profile</p></div><Link className="text-button" to="/skill-gaps">All gaps <ArrowRight size={14} /></Link></div>
        <div className="priority-list">{priorities.map((item, index) => {
          const gap = item.gap
          const level = priorityFor(gap)
          return <div className="priority-item" key={item.name}><span className={`priority-rank ${index < 2 ? 'rank-high' : ''}`}>{String(index + 1).padStart(2, '0')}</span><div className="priority-copy"><strong>{item.name}</strong><small>Current {item.score}% <span>→</span> Target {item.target}%</small></div><div className="priority-action"><Badge tone={level.toLowerCase()}>{level}</Badge><button className="icon-link" aria-label={`View learning path for ${item.name}`} onClick={() => navigate('/learning-pathways')}><ArrowRight size={16} /></button></div></div>
        })}</div>
        <button className="button button-plain full-button" onClick={() => navigate('/skill-gaps')}>Explore skill gap analysis <ArrowRight size={15} /></button>
      </article>
    </section>
    <section className="section-block">
      <div className="section-title-row"><div><div className="eyebrow">CURATED FOR YOUR DEVELOPMENT</div><h2>Recommended learning</h2><p>Learning resources aligned to your role and competency goals.</p></div><Link className="text-button" to="/courses">Browse catalogue <ArrowRight size={15} /></Link></div>
      <div className="course-grid dashboard-courses">{courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} onView={() => navigate('/courses')} />)}</div>
    </section>
    <StudyPlanner />
    <FlashcardRevision />
    <FocusTimer onMinutesChange={setLoggedMinutes} />
    <section className="dashboard-grid dashboard-grid-bottom">
      <article className="panel journey-panel"><div className="panel-heading"><div><h2>My learning journey</h2><p>A practical route from assessment to improvement</p></div><Badge tone="blue">Step 2 of 5</Badge></div>
        <div className="journey-list">{journey.map((step, i) => <div key={step} className={`journey-step ${i < 1 ? 'complete' : i === 1 ? 'current' : ''}`}><span className="journey-node">{i < 1 ? <Check size={13} /> : i + 1}</span><div><strong>{step}</strong><small>{i === 0 ? 'Completed 12 Aug 2025' : i === 1 ? 'In progress · 3 priority skills' : i === 2 ? '3 courses recommended' : 'Upcoming milestone'}</small></div>{i === 1 && <span className="journey-now">CURRENT</span>}</div>)}</div>
      </article>
      <article className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Your learning at a glance</p></div><Link className="text-button" to="/learning-progress">View all</Link></div>
        <div className="activity-list">{activities.map((activity) => <div className="activity-item" key={activity.title}><span className="activity-icon">{activity.icon === 'check' ? <CheckCircle2 size={16} /> : activity.icon === 'play' ? <Play size={15} /> : <FileText size={16} />}</span><div><strong>{activity.title}</strong><small>{activity.time}</small></div></div>)}</div>
        <div className="activity-footer"><Lightbulb size={17} /><span><b>Suggested next step</b><small>Continue your Python for Official Statistics course.</small></span><button className="icon-link" onClick={() => navigate('/courses')} aria-label="Browse courses"><ArrowRight size={16} /></button></div>
      </article>
    </section>
    <section className="quick-actions"><div><h2>Keep building your capability</h2><p>Choose a next step that works for you.</p></div><div className="quick-action-buttons"><button onClick={() => navigate('/assessments')}><ClipboardActionIcon /> Assess competencies</button><button onClick={() => navigate('/learning-pathways')}><Target size={16} /> Explore pathways</button><button onClick={() => navigate('/quiz-studio')}><Sparkles size={16} /> Create a quiz</button><button onClick={() => navigate('/learning-progress')}><TrendingUp size={16} /> Learning progress</button></div></section>
  </div>
}

function ClipboardActionIcon() { return <ListChecks size={16} /> }

const pageInfo = {
  competencies: ['MY PROFILE', 'My competencies', 'Explore your current capabilities across the competency framework.'],
  'skill-gaps': ['INTELLIGENCE', 'Skill gap analysis', 'Understand priority development needs and recommended actions.'],
  'learning-pathways': ['PERSONALIZED LEARNING', 'Learning pathways', 'A sequenced plan to build the competencies that matter for your role.'],
  courses: ['LEARNING LIBRARY', 'Course catalogue', 'Explore learning resources from iGOT Karmayogi, NSSTA and internal catalogues.'],
  'learning-progress': ['YOUR DEVELOPMENT', 'Learning progress', 'Track learning activity and competency development over time.'],
  'learning-assistant': ['LEARNING SUPPORT', 'AI learning assistant', 'Ask questions about statistical methods and learning topics.'],
  profile: ['ACCOUNT', 'My profile', 'Review your learner profile and professional details.'],
  settings: ['PREFERENCES', 'Settings', 'Manage your learning and notification preferences.'],
  'admin-dashboard': ['ADMINISTRATION', 'Workforce dashboard', 'A high-level view of workforce capability and learning activity.'],
  'admin-analytics': ['ADMINISTRATION', 'Workforce analytics', 'Explore aggregate competency and participation indicators.'],
  'admin-courses': ['ADMINISTRATION', 'Course management', 'Review catalogue resources and their publication status.'],
  'admin-assessments': ['ADMINISTRATION', 'Assessment management', 'Review assessment availability and publication status.'],
  'admin-users': ['ADMINISTRATION', 'User management', 'Review demonstration account records and account statuses.'],
  'admin-reports': ['ADMINISTRATION', 'Reports', 'Review and export aggregate demonstration learning data.'],
  'not-found': ['NOT FOUND', 'Page not found', 'The requested page is not available.'],
}

export function PortalPage({ type }) {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') || '')
  const [domain, setDomain] = useState('All domains')
  const [priority, setPriority] = useState('All priorities')
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState('grid')
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState('Recommended')
  const [provider, setProvider] = useState('All providers')
  const [difficulty, setDifficulty] = useState('All levels')
  const [duration, setDuration] = useState('Any duration')
  const navigate = useNavigate()
  const [eyebrow, title, description] = pageInfo[type] || pageInfo['not-found']
  const isAdmin = type.startsWith('admin')
  const isCourses = type === 'courses' || type === 'admin-courses'
  const isCompetencies = type === 'competencies' || type === 'skill-gaps'
  const visibleCompetencies = useMemo(() => competencies.filter((item) => {
    const gap = gapFor(item)
    return (domain === 'All domains' || item.domain === domain)
      && (type !== 'skill-gaps' || priority === 'All priorities' || priorityFor(gap) === priority)
      && item.name.toLowerCase().includes(query.toLowerCase())
  }), [domain, priority, query, type])
  const visibleCourses = useMemo(() => courses.filter((item) => {
    return `${item.title} ${item.domain} ${item.provider}`.toLowerCase().includes(query.toLowerCase())
      && (domain === 'All domains' || item.domain === domain)
      && (provider === 'All providers' || item.provider === provider)
      && (difficulty === 'All levels' || item.level === difficulty)
      && (duration === 'Any duration' || (duration === 'Under 6 hours' ? item.hours < 6 : duration === '6–10 hours' ? item.hours >= 6 && item.hours <= 10 : item.hours > 10))
  }).sort((a, b) => sort === 'Duration' ? a.hours - b.hours : sort === 'Title' ? a.title.localeCompare(b.title) : 0), [domain, query, sort, provider, difficulty, duration])

  if (type === 'learning-assistant') return <AssistantPage />
  if (type === 'learning-progress') return <ProgressPage />
  if (type === 'profile' || type === 'settings') return <ProfilePage type={type} />
  if (type === 'admin-dashboard' || type === 'admin-analytics') return <AdminAnalytics title={title} />
  if (type === 'admin-reports') return <ReportsPage />

  return <div className="page-stack">
    <PageHeader eyebrow={eyebrow} title={title} description={description} actions={type === 'learning-pathways' && <button className="button button-primary" onClick={() => setStatus('Learning goal updated for this demonstration.')}>Update learning goal</button>} />
    {isAdmin && demoNotice}
    {type === 'not-found' && <section className="panel"><EmptyState title="We couldn't find that page" text="Use the navigation to return to a learning or administration page." /><Link className="button button-primary" to="/dashboard">Back to dashboard</Link></section>}
    {type === 'learning-pathways' && <PathwaysPage />}
    {isCompetencies && <>
      {type === 'skill-gaps' && <div className="stat-grid compact-stats"><StatCard icon={Target} label="Competencies assessed" value={competencies.length} detail="Across 4 competency domains" /><StatCard icon={Flag} label="Priority gaps" value={visibleCompetencies.filter((c) => gapFor(c) >= 25).length} detail="Gap of 25 points or more" tone="amber" /><StatCard icon={TrendingUp} label="Average gap" value={`${Math.round(visibleCompetencies.reduce((sum, item) => sum + gapFor(item), 0) / (visibleCompetencies.length || 1))} pts`} detail="Target minus current score" tone="teal" /></div>}
      {type === 'skill-gaps' && <GapChart data={visibleCompetencies.slice(0, 8)} />}
      <section className="panel data-panel">
        <div className="panel-heading"><div><h2>{type === 'skill-gaps' ? 'Competency gaps' : 'Competency profile'}</h2><p>{type === 'skill-gaps' ? 'Gap = role target minus assessed competency score.' : 'Your latest sample assessment results and role targets.'}</p></div>{type === 'competencies' && <button className="button button-secondary button-sm" onClick={() => navigate('/assessments')}><ListChecks size={15} /> Take assessment</button>}</div>
        <div className="filter-row"><SearchInput value={query} onChange={setQuery} placeholder="Search competencies" /><select value={domain} onChange={(e) => setDomain(e.target.value)} aria-label="Filter by domain">{domains.map((d) => <option key={d}>{d}</option>)}</select>{type === 'skill-gaps' && <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority"><option>All priorities</option><option>High</option><option>Medium</option><option>Low</option></select>}</div>
        <div className="competency-grid">{visibleCompetencies.map((item) => { const gap = gapFor(item); return <article className="competency-card" key={item.name}>
          <div className="row-between"><Badge tone="neutral">{item.domain}</Badge>{type === 'skill-gaps' && <Badge tone={priorityFor(gap).toLowerCase()}>{priorityFor(gap)} priority</Badge>}</div><h3>{item.name}</h3><div className="score-row"><strong>{item.score}%</strong><span>Current</span><span className="score-target">Target <b>{item.target}%</b></span></div><ProgressBar value={item.score} target={item.target} /><p className="competency-detail">{type === 'skill-gaps' ? `A ${gap}-point development gap. Building this capability supports accurate, consistent statistical work.` : `Last assessed ${item.date}`}</p><button className="text-button" onClick={() => setSelected(item)}>View details <ArrowRight size={14} /></button>
        </article> })}</div>
        {visibleCompetencies.length === 0 && <EmptyState title="No matching competencies" text="Try changing your search or filters." />}
      </section>
      {selected && <Modal title={selected.name} onClose={() => setSelected(null)} footer={<button className="button button-primary" onClick={() => { setSelected(null); navigate('/learning-pathways') }}>View learning recommendations</button>}>
        <Badge>{selected.domain}</Badge><div className="modal-score"><strong>{selected.score}%</strong><span>Current score</span><strong>{selected.target}%</strong><span>Role target</span></div><ProgressBar value={selected.score} target={selected.target} /><p className="muted">Last assessed {selected.date}. These demonstration values are illustrative and should not be treated as official assessment results.</p><div className="history-box"><b>Assessment history</b><p>12 Aug 2025 · Self-assessment · {selected.score}%</p><p>03 Apr 2025 · Baseline · {Math.max(selected.score - 6, 0)}%</p></div>
      </Modal>}
    </>}
    {isCourses && <section className="panel">
      <div className="panel-heading"><div><h2>{isAdmin ? 'Catalogue resources' : 'Learning resources'}</h2><p>Sample catalogue records · external enrolment is not connected.</p></div><div className="view-toggle"><button className={view === 'grid' ? 'selected' : ''} onClick={() => setView('grid')}>Grid</button><button className={view === 'list' ? 'selected' : ''} onClick={() => setView('list')}>List</button></div></div>
      <div className="filter-row"><SearchInput value={query} onChange={setQuery} placeholder="Search courses, topics, providers" /><select value={domain} onChange={(e) => setDomain(e.target.value)} aria-label="Filter by domain"><option>All domains</option>{[...new Set(courses.map((c) => c.domain))].map((d) => <option key={d}>{d}</option>)}</select><select value={provider} onChange={(e) => setProvider(e.target.value)} aria-label="Filter by provider"><option>All providers</option>{[...new Set(courses.map((c) => c.provider))].map((p) => <option key={p}>{p}</option>)}</select><select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Filter by difficulty"><option>All levels</option>{[...new Set(courses.map((c) => c.level))].map((level) => <option key={level}>{level}</option>)}</select><select value={duration} onChange={(e) => setDuration(e.target.value)} aria-label="Filter by duration"><option>Any duration</option><option>Under 6 hours</option><option>6–10 hours</option><option>Over 10 hours</option></select><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort courses"><option>Recommended</option><option>Title</option><option>Duration</option></select></div>
      <div className={view === 'grid' ? 'course-grid' : 'course-list'}>{visibleCourses.map((course) => <CourseCard key={course.id} course={course} onView={setSelected} isAdmin={isAdmin} />)}</div>{visibleCourses.length === 0 && <EmptyState title="No courses found" text="Try a different search term or filter." />}
      {isAdmin && <div className="demo-note-small"><ShieldCheck size={15} /> Catalogue editing actions require the authorized backend service and are not enabled in this demo.</div>}
      {selected && <Modal title={selected.title} onClose={() => setSelected(null)} footer={<><button className="button button-secondary" onClick={() => setSelected(null)}>Close</button><button className="button button-primary" onClick={() => { setSelected(null); setStatus(isAdmin ? 'Course management actions require the authorized catalogue backend.' : 'This sample course is not connected to an enrolment service.') }}>{isAdmin ? 'Review management access' : 'Start learning'}</button></>}><Badge tone="blue">{selected.provider}</Badge><p>{selected.description}</p><div className="course-meta modal-course-meta"><span><Layers3 size={14} />{selected.domain}</span><span><Clock3 size={14} />{selected.hours} hours</span><span><GraduationCap size={14} />{selected.level}</span></div><p className="muted">{isAdmin ? 'This sample catalogue record is read-only. Management changes require the authorized backend service.' : 'This is a sample catalogue item. Course enrolment status must be confirmed by a connected provider service.'}</p></Modal>}
    </section>}
    {type === 'admin-users' && <UsersPage />}
    {type === 'admin-assessments' && <AssessmentManagement />}
    {type === 'admin-courses' && null}
    {status && <Toast message={status} onClose={() => setStatus('')} />}
  </div>
}

function GapChart({ data }) {
  return <section className="panel compact-chart-panel"><div className="panel-heading"><div><h2>Current score vs role target</h2><p>Top competencies by development opportunity</p></div><div className="chart-legend"><span><i className="legend-blue" />Current</span><span><i className="legend-teal" />Target</span></div></div><div className="chart-area gap-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 30 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f5" /><XAxis dataKey="name" tick={{ fontSize: 10, fill: '#66758a' }} interval={0} angle={-20} textAnchor="end" /><YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#8491a2' }} /><Tooltip /><Bar dataKey="score" name="Current score" fill="#1d5fa7" radius={[4, 4, 0, 0]} /><Bar dataKey="target" name="Role target" fill="#168c83" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></section>
}

function PathwaysPage() {
  const [domain, setDomain] = useState('All domains')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const list = courses.filter((c) => domain === 'All domains' || c.domain === domain)
  return <div className="page-stack">
    {demoNotice}<div className="pathway-summary panel"><div className="pathway-summary-icon"><Target size={22} /></div><div className="pathway-summary-copy"><Badge tone="teal">PERSONALIZED PLAN · DEMO</Badge><h2>Statistical capability development</h2><p>Recommended based on your role profile and sample competency gaps.</p></div><div className="pathway-hours"><strong>34</strong><span>estimated hours</span></div></div>
    <section className="panel"><div className="panel-heading"><div><h2>Your recommended sequence</h2><p>Suggested courses to support your development goals.</p></div><select value={domain} onChange={(e) => setDomain(e.target.value)} aria-label="Filter pathways by domain"><option>All domains</option>{[...new Set(courses.map((c) => c.domain))].map((d) => <option key={d}>{d}</option>)}</select></div>
      <div className="pathway-timeline">{list.map((course, i) => <div className="pathway-step" key={course.id}><div className={`pathway-step-indicator ${course.progress === 100 ? 'done' : course.progress ? 'in-progress' : ''}`}>{course.progress === 100 ? <Check size={15} /> : String(i + 1).padStart(2, '0')}</div><div className="pathway-step-body"><div className="row-between"><div><Badge tone={course.provider.startsWith('NSSTA') ? 'teal' : 'blue'}>{course.provider}</Badge><h3>{course.title}</h3><p>{course.description}</p></div><Badge tone={course.progress === 100 ? 'success' : course.progress ? 'blue' : 'neutral'}>{course.progress === 100 ? 'Completed' : course.progress ? 'In progress' : 'Not started'}</Badge></div><div className="pathway-step-bottom"><span><Clock3 size={14} />{course.hours} hours</span><span><GraduationCap size={14} />{course.level}</span><button className="text-button" onClick={() => setSelected(course)}>View details <ArrowRight size={14} /></button><button className="button button-secondary button-sm" onClick={() => setNotice('Progress can only be confirmed by the connected learning provider.')}>{course.progress ? 'Continue course' : 'Start course'}</button></div></div></div>)}</div>
    </section>{selected && <Modal title={selected.title} onClose={() => setSelected(null)}><p>{selected.description}</p><p className="muted">Prerequisites: foundational statistical concepts are recommended. Expected improvement is an estimate and depends on course completion and subsequent assessment.</p><div className="course-meta"><span><Clock3 size={14} />{selected.hours} hours</span><span><GraduationCap size={14} />{selected.level}</span></div></Modal>}{notice && <Toast message={notice} onClose={() => setNotice('')} />}
  </div>
}

function Toast({ message, onClose }) {
  return <div className="toast-message" role="status">{message}<button className="icon-button" aria-label="Dismiss message" onClick={onClose}><X size={15} /></button></div>
}

function UsersPage() {
  const [search, setSearch] = useState('')
  const [current, setCurrent] = useState(1)
  const [confirm, setConfirm] = useState(null)
  const [notice, setNotice] = useState('')
  const [users, setUsers] = useState(demoUsers)
  const filtered = users.filter((u) => `${u.name} ${u.department} ${u.designation}`.toLowerCase().includes(search.toLowerCase()))
  const pageSize = 4
  const items = filtered.slice((current - 1) * pageSize, current * pageSize)
  return <section className="panel data-panel"><div className="panel-heading"><div><h2>Accounts</h2><p>Aggregate demonstration records only · authorization must be enforced by backend.</p></div><button className="button button-secondary button-sm" onClick={() => setNotice('User provisioning is managed by the authorized identity service.') }><Users size={15} /> Provisioning</button></div><div className="filter-row"><SearchInput value={search} onChange={(v) => { setSearch(v); setCurrent(1) }} placeholder="Search users" /><span className="table-count">{filtered.length} accounts</span></div>
    <div className="table-scroll"><table><thead><tr><th>Name</th><th>Department</th><th>Designation</th><th>Role</th><th>Status</th><th>Last active</th><th>Action</th></tr></thead><tbody>{items.map((u) => <tr key={u.name}><td><b>{u.name}</b></td><td>{u.department}</td><td>{u.designation}</td><td>{u.role}</td><td><Badge tone={u.status === 'Active' ? 'success' : 'neutral'}>{u.status}</Badge></td><td>{u.last}</td><td><button className="text-button" onClick={() => setConfirm(u)}>{u.status === 'Active' ? 'Deactivate' : 'Activate'}</button></td></tr>)}</tbody></table></div>
    {items.length === 0 && <EmptyState title="No accounts found" text="Try a different search." />}
    <div className="pagination"><span>Page {current} of {Math.max(1, Math.ceil(filtered.length / pageSize))}</span><div><button className="icon-button" disabled={current === 1} onClick={() => setCurrent(current - 1)} aria-label="Previous page"><ChevronLeft size={17} /></button><button className="icon-button" disabled={current >= Math.ceil(filtered.length / pageSize)} onClick={() => setCurrent(current + 1)} aria-label="Next page"><ChevronRight size={17} /></button></div></div>
    {notice && <Toast message={notice} onClose={() => setNotice('')} />}{confirm && <Modal title={`${confirm.status === 'Active' ? 'Deactivate' : 'Activate'} account?`} onClose={() => setConfirm(null)} footer={<><button className="button button-secondary" onClick={() => setConfirm(null)}>Cancel</button><button className="button button-danger" onClick={() => { setUsers(users.map((u) => u.name === confirm.name ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u)); setConfirm(null) }}>Confirm demo change</button></>}><p>This changes only the local demonstration view. Account actions require backend authorization.</p></Modal>}
  </section>
}

function AssessmentManagement() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const rows = demoAssessments.filter((r) => r.title.toLowerCase().includes(search.toLowerCase()))
  return <section className="panel data-panel"><div className="panel-heading"><div><h2>Assessment catalogue</h2><p>Sample assessment records · publication actions require backend support.</p></div></div><div className="filter-row"><SearchInput value={search} onChange={setSearch} placeholder="Search assessments" /></div><div className="table-scroll"><table><thead><tr><th>Assessment</th><th>Questions</th><th>Owner</th><th>Status</th><th>Actions</th></tr></thead><tbody>{rows.map((r) => <tr key={r.title}><td><b>{r.title}</b></td><td>{r.questions}</td><td>{r.owner}</td><td><Badge tone={r.status === 'Published' ? 'success' : 'warning'}>{r.status}</Badge></td><td><button className="text-button" onClick={() => setSelected(r)}>Preview</button></td></tr>)}</tbody></table></div>{selected && <Modal title={selected.title} onClose={() => setSelected(null)}><div className="row-between"><Badge tone={selected.status === 'Published' ? 'success' : 'warning'}>{selected.status}</Badge><Badge>{selected.questions} questions</Badge></div><p>Owner: {selected.owner}</p><p className="muted">This is a sample assessment record. Editing and publication are not connected to the authorized assessment backend.</p></Modal>}</section>
}

function ProgressPage() {
  return <div className="page-stack"><PageHeader eyebrow="YOUR DEVELOPMENT" title="Learning progress" description="A view of learning activity and competency development." />{demoNotice}<div className="stat-grid"><StatCard icon={Clock3} label="Learning hours" value="42.5" detail="Financial year to date" tone="blue" /><StatCard icon={BookOpen} label="Courses completed" value="6" detail="2 currently in progress" tone="teal" /><StatCard icon={Target} label="Competency score" value="67%" detail="Demonstration baseline comparison" tone="violet" /><StatCard icon={Award} label="Learning goals" value="3 / 5" detail="Goals in progress" tone="amber" /></div><section className="panel progress-chart-panel"><div className="panel-heading"><div><h2>Learning activity &amp; competency trend</h2><p>Monthly sample records · trend is illustrative only.</p></div><select aria-label="Chart range"><option>Last 6 months</option><option>This year</option></select></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={progressMonthly}><defs><linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d5fa7" stopOpacity={0.16} /><stop offset="95%" stopColor="#1d5fa7" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f5" /><XAxis dataKey="month" tick={{ fontSize: 11, fill: '#66758a' }} /><YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#66758a' }} /><YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 10, fill: '#66758a' }} /><Tooltip /><Legend /><Area yAxisId="left" type="monotone" dataKey="hours" name="Learning hours" stroke="#1d5fa7" fill="url(#hoursFill)" strokeWidth={2} /><Area yAxisId="right" type="monotone" dataKey="score" name="Competency score" stroke="#168c83" fill="none" strokeWidth={2} /></AreaChart></ResponsiveContainer></div></section><div className="dashboard-grid"><section className="panel"><div className="panel-heading"><div><h2>Learning goals</h2><p>Development focus areas</p></div></div>{['Build Python analysis skills', 'Strengthen sampling methods', 'Complete 30 learning hours'].map((g, i) => <div className="goal-row" key={g}><span>{g}</span><b>{[45, 28, 72][i]}%</b><ProgressBar value={[45, 28, 72][i]} /></div>)}</section><section className="panel"><div className="panel-heading"><div><h2>Achievements</h2><p>Learning milestones</p></div></div><div className="achievement-row"><span className="achievement-medal"><Award size={20} /></span><span><b>Foundations in Data Quality</b><small>Course completion · demonstration record</small></span></div><div className="achievement-row"><span className="achievement-medal"><CheckCircle2 size={20} /></span><span><b>Learning plan started</b><small>Milestone · demonstration record</small></span></div></section></div></div>
}

function AdminAnalytics({ title }) {
  const chartData = adminDepartmentData
  return <div className="page-stack"><PageHeader eyebrow="ADMINISTRATION" title={title} description="Aggregate indicators for planning learning and capacity development." />{demoNotice}<div className="filter-row admin-filter"><select aria-label="Department filter"><option>All departments</option><option>MoSPI</option><option>NSO</option><option>NSSTA</option></select><select aria-label="Role filter"><option>All roles</option><option>Learner</option><option>Trainer</option></select><select aria-label="Date range"><option>Last 12 months</option><option>Last 6 months</option></select></div><div className="stat-grid"><StatCard icon={Users} label="Total learners" value="1,248" detail="Sample aggregate" tone="blue" /><StatCard icon={Activity} label="Active learners" value="864" detail="Illustrative active count" tone="teal" /><StatCard icon={GraduationCap} label="Training completion" value="68%" detail="Sample completion rate" tone="violet" /><StatCard icon={Target} label="Average competency" value="64%" detail="Aggregate demo score" tone="amber" /></div><div className="dashboard-grid"><section className="panel progress-chart-panel"><div className="panel-heading"><div><h2>Department comparison</h2><p>Illustrative aggregate competency scores.</p></div></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f5" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: '#66758a' }} /><YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#66758a' }} /><Tooltip /><Bar dataKey="score" name="Avg. competency" fill="#1d5fa7" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div></section><section className="panel progress-chart-panel"><div className="panel-heading"><div><h2>Training participation</h2><p>Illustrative learner counts.</p></div></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} layout="vertical"><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#edf1f5" /><XAxis type="number" tick={{ fontSize: 10, fill: '#66758a' }} /><YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 10, fill: '#66758a' }} /><Tooltip /><Bar dataKey="learners" name="Learners" fill="#168c83" radius={[0, 5, 5, 0]} /></BarChart></ResponsiveContainer></div></section></div><div className="insight-strip"><Lightbulb size={19} /><div><b>Emerging development area</b><span>Programming &amp; data analytics appears as a common development theme in this sample dataset.</span></div></div></div>
}

function ReportsPage() {
  const [notice, setNotice] = useState('')
  const exportCsv = () => {
    const rows = [['Department', 'Learners', 'Training completion', 'Average competency'], ['MoSPI', 82, '68%', '71%'], ['NSO', 67, '64%', '65%'], ['NSSTA', 48, '73%', '76%']]
    const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a'); a.href = url; a.download = 'skillset-demo-report.csv'; a.click(); URL.revokeObjectURL(url)
    setNotice('Demo report downloaded. This file contains illustrative aggregate values only.')
  }
  return <div className="page-stack"><PageHeader eyebrow="ADMINISTRATION" title="Reports" description="Review sample aggregate learning and competency indicators." actions={<><button className="button button-secondary" onClick={() => window.print()}>Print report</button><button className="button button-primary" onClick={exportCsv}>Export CSV</button></>} />{demoNotice}<section className="panel"><div className="panel-heading"><div><h2>Department learning summary</h2><p>Aggregate demonstration data only · actual exports must follow backend authorization.</p></div></div><div className="table-scroll"><table><thead><tr><th>Department</th><th>Learners</th><th>Training completion</th><th>Average competency</th><th>Priority gaps</th></tr></thead><tbody><tr><td>MoSPI</td><td>82</td><td>68%</td><td>71%</td><td>3</td></tr><tr><td>NSO</td><td>67</td><td>64%</td><td>65%</td><td>4</td></tr><tr><td>NSSTA</td><td>48</td><td>73%</td><td>76%</td><td>2</td></tr></tbody></table></div></section>{notice && <Toast message={notice} onClose={() => setNotice('')} />}</div>
}

function ProfilePage({ type }) {
  const [notice, setNotice] = useState('')
  return <div className="page-stack"><PageHeader eyebrow={type === 'profile' ? 'ACCOUNT' : 'PREFERENCES'} title={type === 'profile' ? 'My profile' : 'Settings'} description={type === 'profile' ? 'Your professional profile information.' : 'Manage learning preferences for this demonstration.'} /><section className="panel form-panel">{type === 'profile' ? <><div className="profile-large"><span className="avatar">AR</span><div><h2>{learner.name}</h2><p>{learner.role}</p></div></div><div className="profile-fields"><label>Department<input value={learner.department} readOnly /></label><label>Account type<input value="Learner demonstration account" readOnly /></label><label>Preferred language<select><option>English</option><option>Hindi</option></select></label><label>Learning interests<input defaultValue="Statistical methods, Python, data quality" /></label></div></> : <div className="settings-options"><label><span><b>Learning reminders</b><small>Receive a reminder to continue your active learning plan.</small></span><input type="checkbox" defaultChecked /></label><label><span><b>Course recommendations</b><small>Show recommendations based on your sample competency profile.</small></span><input type="checkbox" defaultChecked /></label><label><span><b>Preferred language</b><small>Choose the language for learning content where available.</small></span><select><option>English</option><option>Hindi</option></select></label></div>}<button className="button button-primary" onClick={() => setNotice('Preference changes are local to this demonstration; no profile service is connected.')}>Save changes</button>{notice && <p className="form-note" role="status">{notice}</p>}</section></div>
}

function AssistantPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [text, setText] = useState(() => searchParams.get('prompt') || '')
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  const prompts = ['What are my top skill gaps?', 'Help me plan for my exam', 'Explain Gauss’s Law (Physics 12)', 'Recommend courses for Python']
  const send = async (value) => {
    const question = value.trim()
    if (!question || typing) return
    setMessages((items) => [...items, { role: 'user', text: question }]); setText(''); setTyping(true)
    const { askChatbot } = await import('../services/chatbotEngine')
    const data = await askChatbot(question, { pathname: '/learning-assistant' })
    setMessages((items) => [...items, { role: 'assistant', text: data.text, actions: data.actions || [] }])
    setTyping(false)
  }
  return <div className="page-stack"><PageHeader eyebrow="LEARNING SUPPORT" title="AI learning assistant" description="Ask questions about your skill gaps, exam study plan, Physics, Chemistry, Maths, Python, SQL, and statistics." /><section className="assistant-panel panel"><div className="assistant-header"><span className="assistant-avatar"><Sparkles size={20} /></span><div><b>SkillSet AI Copilot</b><small>Context-aware assistant · Live API with smart local fallback</small></div><Badge tone="teal">Online</Badge></div><div className="chat-body">{messages.length === 0 ? <div className="assistant-welcome"><span className="assistant-large-icon"><MessageSquareText size={25} /></span><h2>What would you like to learn?</h2><p>Choose a prompt or ask any question about your competencies, courses, or revision subjects.</p><div className="prompt-grid">{prompts.map((p) => <button key={p} onClick={() => send(p)}>{p}<ArrowRight size={14} /></button>)}</div></div> : messages.map((m, i) => <div className={`chat-message ${m.role}`} key={i}><span>{m.role === 'user' ? 'You' : 'SkillSet AI'}</span><p style={{ whiteSpace: 'pre-line' }}>{m.text}</p>{m.actions?.length > 0 && <div className="chatbot-action-chips" style={{ marginTop: 8 }}>{m.actions.map((a) => <button key={a.label} type="button" className="chatbot-action-chip" onClick={() => navigate(a.to)}>{a.label} <ArrowUpRight size={12} /></button>)}</div>}</div>)}{typing && <div className="chat-message assistant"><span>SkillSet AI</span><div className="chatbot-typing"><span /><span /><span /></div></div>}</div><form className="chat-composer" onSubmit={(e) => { e.preventDefault(); send(text) }}><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a learning question..." aria-label="Message" /><button className="button button-primary" disabled={!text.trim() || typing}><Send size={16} /> Send</button></form></section></div>
}

export function QuizStudio() {
  const [searchParams] = useSearchParams()
  const fileInput = useRef(null)
  const [file, setFile] = useState(null)
  const [topic, setTopic] = useState(() => searchParams.get('topic') || '')
  const [count, setCount] = useState(() => searchParams.get('count') || '5')
  const [difficulty, setDifficulty] = useState('Medium')
  const [questionType, setQuestionType] = useState('Multiple choice')
  const [language, setLanguage] = useState('English')
  const [busy, setBusy] = useState(false)
  const [phase, setPhase] = useState('')
  const [error, setError] = useState('')
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(false)
  const [notice, setNotice] = useState('')
  const maxBytes = 20 * 1024 * 1024
  const supported = ['pdf', 'docx', 'pptx', 'txt']
  useEffect(() => {
    let saved
    try {
      const raw = localStorage.getItem('skillset-quiz-draft')
      if (!raw) return
      saved = JSON.parse(raw)
    } catch {
      setError('A saved browser draft could not be read. You can remove it by saving a new draft.')
      return
    }
    if (!Array.isArray(saved?.questions)) {
      setError('A saved browser draft has an unsupported format. Save a new draft to replace it.')
      return
    }
    setTopic(typeof saved.title === 'string' ? saved.title : '')
    setItems(saved.questions)
    setNotice('Restored a local browser draft. It has not been saved to the backend.')
  }, [])
  const setSelectedFile = (candidate) => {
    setError(''); setNotice('')
    if (!candidate) return
    const extension = candidate.name.split('.').pop().toLowerCase()
    if (!supported.includes(extension)) { setFile(null); setError('Unsupported file type. Choose a PDF, DOCX, PPTX, or TXT file.'); return }
    if (candidate.size > maxBytes) { setFile(null); setError('This file is larger than the 20 MB demonstration limit.'); return }
    setFile(candidate)
  }
  const normalizeQuestions = (payload) => {
    const raw = Array.isArray(payload) ? payload : payload?.questions || payload?.quiz?.questions
    if (!Array.isArray(raw)) throw new Error('The quiz service response did not contain a questions list.')
    return raw.map((q, i) => {
      const options = Array.isArray(q.options) ? q.options : Array.isArray(q.answers) ? q.answers : []
      const answer = Number.isInteger(q.answer) ? q.answer : Number.isInteger(q.correctAnswerIndex) ? q.correctAnswerIndex : 0
      return {
        id: q.id || `generated-${Date.now()}-${i}`,
        prompt: q.prompt || q.question || '',
        options: Array.from({ length: 4 }, (_, optionIndex) => {
          const option = options[optionIndex]
          return typeof option === 'string' ? option : option?.text || option?.label || ''
        }),
        answer: answer >= 0 && answer < 4 ? answer : 0,
        explanation: q.explanation || '',
        difficulty: q.difficulty || difficulty,
      }
    })
  }
  const generate = async (e) => {
    e.preventDefault()
    if (!file) { setError('Select a learning material file before generating a quiz.'); return }
    setError(''); setBusy(true); setPhase('Uploading file and requesting question generation…')
    try {
      const response = await generateQuiz({ file, topic, count, difficulty, questionType, language })
      setPhase(''); setItems(normalizeQuestions(response)); setNotice('Questions received from the configured quiz service.')
    } catch (e) {
      setPhase('')
      setError(`${e.message} No quiz was generated. Confirm the backend endpoint and contract with Yatharth; demo questions are not substituted.`)
    } finally { setBusy(false) }
  }
  const edit = (index, key, value, optionIndex) => setItems((prev) => prev.map((q, i) => {
    if (index !== i) return q
    if (key === 'option') return { ...q, options: q.options.map((o, oi) => oi === optionIndex ? value : o) }
    return { ...q, [key]: value }
  }))
  const addQuestion = () => setItems((prev) => [...prev, { id: `draft-${Date.now()}`, prompt: '', options: ['', '', '', ''], answer: 0, explanation: '', difficulty }])
  const saveDraft = () => {
    try {
      localStorage.setItem('skillset-quiz-draft', JSON.stringify({ title: topic || 'Untitled quiz', questions: items, savedAt: new Date().toISOString() }))
      setNotice('Draft saved locally in this browser. It has not been saved to the backend.')
    } catch { setError('Could not save this draft in browser storage. Download your work or try again.') }
  }
  const publish = () => setError('Publishing is not connected. Agree the publish endpoint and permissions with the assessment backend team.')
  return <div className="page-stack">
    <PageHeader eyebrow="ASSESSMENT AUTHORING" title="AI Quiz Studio" description="Create and review draft questions from learning materials. Generation requires the configured assessment backend." />
    <div className="integration-banner"><Sparkles size={17} /><span><b>Backend integration boundary</b> — AI question generation is requested through the quiz service. This frontend does not contain or replace the AI engine.</span></div>
    <div className="quiz-layout">
      <form className="panel quiz-setup" onSubmit={generate}>
        <div className="panel-heading"><div><h2>Quiz details</h2><p>Set the generation parameters.</p></div><span className="step-number">01</span></div>
        <label className="field-label">Learning material <span className="required">*</span></label>
        <button className={`upload-zone${file ? ' has-file' : ''}`} type="button" onClick={() => fileInput.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); setSelectedFile(e.dataTransfer.files?.[0]) }}>
          {file ? <><span className="upload-icon"><FileText size={22} /></span><strong>{file.name}</strong><small>{(file.size / 1024 / 1024).toFixed(2)} MB · Ready to upload</small></> : <><span className="upload-icon"><CloudUpload size={23} /></span><strong>Drop a file here or browse</strong><small>Proposed: PDF, DOCX, PPTX, TXT · 20 MB client-side limit</small></>}
        </button>
        <input ref={fileInput} className="sr-only" type="file" accept=".pdf,.docx,.pptx,.txt" onChange={(e) => setSelectedFile(e.target.files?.[0])} />
        {file && <button className="file-remove" type="button" onClick={() => { setFile(null); if (fileInput.current) fileInput.current.value = '' }}><Trash2 size={14} /> Remove file</button>}
        <label className="field-label" htmlFor="topic">Topic or learning objective <span className="optional">(optional)</span></label><input id="topic" className="form-control" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Principles of survey sampling" />
        <div className="form-grid-two"><label className="field-label">Number of questions<select className="form-control" value={count} onChange={(e) => setCount(e.target.value)}>{[5, 10, 15, 20].map((n) => <option key={n}>{n}</option>)}</select></label><label className="field-label">Difficulty<select className="form-control" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>{['Easy', 'Medium', 'Hard'].map((v) => <option key={v}>{v}</option>)}</select></label><label className="field-label">Question type<select className="form-control" value={questionType} onChange={(e) => setQuestionType(e.target.value)}><option>Multiple choice</option><option>True or false</option></select></label><label className="field-label">Language<select className="form-control" value={language} onChange={(e) => setLanguage(e.target.value)}><option>English</option><option>Hindi</option></select></label></div>
        {error && <ErrorState text={error} />}{phase && <div className="processing-state"><span className="spinner" />{phase}</div>}
        <button className="button button-primary full-button generate-button" disabled={busy}>{busy ? <><span className="spinner light" /> Requesting generation…</> : <><Sparkles size={16} /> Generate quiz</>}</button>
        <p className="privacy-note"><LockKeyhole size={13} /> Files are sent to the configured backend. Do not upload sensitive or restricted data.</p>
      </form>
      <section className="panel question-editor"><div className="panel-heading"><div><h2>Question editor</h2><p>{items.length ? `${items.length} question${items.length === 1 ? '' : 's'} · review before use` : 'Generated questions will appear here.'}</p></div>{items.length > 0 && <button className="button button-secondary button-sm" onClick={() => setModal(true)}>Preview quiz</button>}</div>
        {notice && <div className="success-message"><CheckCircle2 size={15} />{notice}<button className="icon-button" onClick={() => setNotice('')} aria-label="Dismiss"><X size={14} /></button></div>}
        {items.length === 0 ? <div className="editor-empty"><span><FileText size={23} /></span><strong>Your workspace is ready</strong><p>Choose learning material and request questions. A live backend connection is required; sample questions will not be presented as generated results.</p></div> : <div className="editor-question-list">{items.map((q, i) => <article className="editable-question" key={q.id}><div className="editable-question-head"><div className="row-between"><Badge tone="blue">Question {i + 1}</Badge><div className="question-actions"><Badge>{q.difficulty}</Badge><button className="text-button" onClick={() => setError('Question regeneration is not connected. Confirm a regenerate-question endpoint with the assessment backend owner.')}>Regenerate</button><button className="icon-button danger-icon" onClick={() => setItems(items.filter((item) => item.id !== q.id))} aria-label={`Delete question ${i + 1}`}><Trash2 size={15} /></button></div></div></div><label className="field-label">Question</label><textarea className="form-control" rows="2" value={q.prompt} onChange={(e) => edit(i, 'prompt', e.target.value)} placeholder="Enter question text" /><div className="editor-options"><span className="field-label">Answer options · select the correct answer</span>{(q.options.length ? q.options : ['', '', '', '']).slice(0, 4).map((option, oi) => <label className={`option-editor${q.answer === oi ? ' correct' : ''}`} key={oi}><input type="radio" name={`correct-${q.id}`} checked={q.answer === oi} onChange={() => edit(i, 'answer', oi)} aria-label={`Mark option ${oi + 1} correct`} /><span className="option-letter">{String.fromCharCode(65 + oi)}</span><input value={option} onChange={(e) => edit(i, 'option', e.target.value, oi)} aria-label={`Option ${oi + 1}`} placeholder={`Option ${oi + 1}`} /></label>)}</div><label className="field-label">Explanation</label><textarea className="form-control" rows="2" value={q.explanation} onChange={(e) => edit(i, 'explanation', e.target.value)} placeholder="Explain why the correct answer is right" /></article>)}</div>}
        <div className="editor-footer"><button className="button button-secondary" onClick={addQuestion}><Plus size={15} /> Add question</button><div><button className="button button-secondary" disabled={!items.length} onClick={saveDraft}><Save size={15} /> Save draft</button><button className="button button-primary" disabled={!items.length} onClick={publish}>Publish quiz <ArrowRight size={15} /></button></div></div>
      </section>
    </div>
    {modal && <Modal title={topic || 'Quiz preview'} onClose={() => setModal(false)} footer={<button className="button button-primary" onClick={() => setModal(false)}>Close preview</button>}><div className="quiz-preview">{items.map((q, i) => <div key={q.id}><Badge>Question {i + 1}</Badge><h3>{q.prompt || 'Question text not entered'}</h3><ol type="A">{q.options.map((option, oi) => <li className={q.answer === oi ? 'preview-answer' : ''} key={oi}>{option || 'Option not entered'} {q.answer === oi && <b>· Correct</b>}</li>)}</ol><p className="muted">{q.explanation || 'No explanation provided.'}</p></div>)}</div></Modal>}
  </div>
}

export function AssessmentPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirm, setConfirm] = useState(false)
  const [started, setStarted] = useState(Boolean(id))
  const [notice, setNotice] = useState('')
  const activeQuestion = questions[index]
  const submit = () => {
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0)
    const result = { title: 'Statistical Methods Fundamentals', score: Math.round(correct / questions.length * 100), correct, total: questions.length, answers, completedAt: new Date().toISOString(), demo: true }
    sessionStorage.setItem('skillset-last-result', JSON.stringify(result))
    setConfirm(false); navigate('/assessment-results/demo-statistics')
  }
  if (!started) return <div className="page-stack"><PageHeader eyebrow="ASSESSMENT CENTRE" title="Assessments & quizzes" description="Practice and check your understanding with sample assessments." />{demoNotice}<div className="assessment-list">{[
    { title: 'Statistical Methods Fundamentals', topic: 'Sampling and survey design', difficulty: 'Intermediate', length: 3, minutes: 8, status: 'Not started', score: '—' },
    { title: 'Data Quality & Metadata', topic: 'Quality frameworks', difficulty: 'Beginner', length: 3, minutes: 6, status: 'Completed', score: '78%' },
    { title: 'Cybersecurity Awareness', topic: 'Safe handling of official data', difficulty: 'Beginner', length: 3, minutes: 5, status: 'Not started', score: '—' },
  ].map((item, i) => <article className="assessment-card panel" key={item.title}><div className="assessment-card-icon"><ClipboardCheck size={20} /></div><div className="assessment-card-main"><div className="row-between"><Badge tone="blue">{item.difficulty}</Badge><Badge tone={item.status === 'Completed' ? 'success' : 'neutral'}>{item.status}</Badge></div><h2>{item.title}</h2><p>{item.topic}</p><div className="course-meta"><span><CircleHelp size={14} />{item.length} questions</span><span><Clock3 size={14} />About {item.minutes} min</span><span>Best score {item.score}</span></div></div><button className="button button-primary" onClick={() => { setStarted(true); navigate(`/assessments/${i === 0 ? 'demo-statistics' : `demo-${i}`}`) }}>{item.status === 'Completed' ? 'Try again' : 'Start assessment'}<ArrowRight size={15} /></button></article>)}</div><section className="panel assessment-footnote"><ShieldCheck size={17} /><p>Demonstration assessments use local sample questions and deterministic scoring. Results are not official and are not submitted to a backend.</p></section></div>
  const answeredCount = Object.keys(answers).length
  return <div className="page-stack"><PageHeader eyebrow="DEMONSTRATION ASSESSMENT" title="Statistical Methods Fundamentals" description="Sample practice assessment · answers are scored locally in this demonstration." actions={<button className="button button-plain" onClick={() => navigate('/assessments')}><ChevronLeft size={16} /> Exit assessment</button>} />
    <div className="assessment-progress panel"><div className="row-between"><span>Question {index + 1} of {questions.length}</span><span>{answeredCount} of {questions.length} answered</span></div><ProgressBar value={answeredCount / questions.length * 100} /><div className="question-jump">{questions.map((_, i) => <button key={i} className={`${index === i ? 'active' : ''} ${answers[i] !== undefined ? 'answered' : ''}`} onClick={() => setIndex(i)} aria-label={`Go to question ${i + 1}`}>{i + 1}</button>)}</div></div>
    <section className="panel question-panel"><div className="question-overline"><Badge tone="teal">MULTIPLE CHOICE</Badge><span>Choose one answer</span></div><h2>{activeQuestion.prompt}</h2><div className="answer-options">{activeQuestion.options.map((option, i) => <button key={option} className={`answer-option${answers[index] === i ? ' selected' : ''}`} onClick={() => setAnswers({ ...answers, [index]: i })}><span className="answer-letter">{String.fromCharCode(65 + i)}</span>{option}{answers[index] === i && <CheckCircle2 className="answer-check" size={18} />}</button>)}</div><div className="question-navigation"><button className="button button-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}><ChevronLeft size={16} /> Previous</button><button className="button button-secondary" disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next <ChevronRight size={16} /></button></div></section>
    <div className="submit-assessment-row"><span>{questions.length - answeredCount} unanswered</span><button className="button button-primary" onClick={() => setConfirm(true)}>Review &amp; submit <ArrowRight size={15} /></button></div>
    {notice && <Toast message={notice} onClose={() => setNotice('')} />}{confirm && <Modal title="Submit this assessment?" onClose={() => setConfirm(false)} footer={<><button className="button button-secondary" onClick={() => setConfirm(false)}>Continue assessment</button><button className="button button-primary" onClick={submit}>Submit answers</button></>}><p>You answered {answeredCount} of {questions.length} questions. Unanswered questions will be scored as incorrect.</p><p className="muted">This is a local practice result and will not be sent to a backend.</p></Modal>}
  </div>
}

export function ResultsPage() {
  const navigate = useNavigate()
  let result
  try { result = JSON.parse(sessionStorage.getItem('skillset-last-result') || 'null') } catch { result = null }
  if (!result) return <div className="page-stack"><PageHeader eyebrow="ASSESSMENT RESULTS" title="No recent result" description="Complete a sample assessment to view your result summary." /><button className="button button-primary" onClick={() => navigate('/assessments')}>Browse assessments</button></div>
  return <div className="page-stack"><PageHeader eyebrow="PRACTICE RESULT" title="Assessment complete" description={result.title} actions={<button className="button button-secondary" onClick={() => navigate('/assessments')}>Back to assessments</button>} />{demoNotice}<section className="result-hero panel"><div className="result-score"><strong>{result.score}%</strong><span>Practice score</span></div><div><Badge tone="teal">DEMONSTRATION RESULT</Badge><h2>Good effort. Keep building your knowledge.</h2><p>{result.correct} correct of {result.total} questions · Completed {new Date(result.completedAt).toLocaleString()}</p></div></section><section className="panel result-review"><div className="panel-heading"><div><h2>Question review</h2><p>Review explanations to reinforce your understanding.</p></div></div>{questions.map((q, i) => <article className="result-question" key={q.prompt}><div className="row-between"><h3>Question {i + 1}</h3><Badge tone={result.answers[i] === q.answer ? 'success' : 'danger'}>{result.answers[i] === q.answer ? 'Correct' : 'Review'}</Badge></div><p>{q.prompt}</p><div className="answer-review"><span>Your answer: <b>{result.answers[i] === undefined ? 'Not answered' : q.options[result.answers[i]]}</b></span><span>Correct answer: <b>{q.options[q.answer]}</b></span></div><p className="explanation-text">{q.explanation}</p></article>)}</section><div className="result-actions"><button className="button button-secondary" onClick={() => navigate('/learning-pathways')}>Explore related learning</button><button className="button button-primary" onClick={() => navigate('/assessments/demo-statistics')}>Try again</button></div></div>
}

export function AuthPage({ mode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(location.state?.message || '')
  const [success, setSuccess] = useState('')
  const submit = async (e) => {
    e.preventDefault(); setError(''); setSuccess('')
    const form = new FormData(e.currentTarget)
    setBusy(true)
    try {
      const { authService } = await import('../services/authService')
      if (mode === 'login') {
        await authService.login({ email: form.get('email'), password: form.get('password') })
        navigate('/dashboard')
      } else if (mode === 'register') {
        if (form.get('password') !== form.get('confirmPassword')) throw new Error('Passwords do not match.')
        await authService.register({
          name: form.get('name'), email: form.get('email'), password: form.get('password'),
          department: form.get('department'), designation: form.get('designation'), jobRole: form.get('jobRole'),
          experienceYears: Number(form.get('experienceYears')), qualifications: form.get('qualifications'),
          language: form.get('language'), role: 'learner',
        })
        setSuccess('Your registration request was received. Follow the backend confirmation process.')
      } else {
        await authService.forgotPassword(form.get('email'))
        setSuccess('If this email is registered, password recovery instructions will be sent by the identity service.')
      }
    } catch (e) { setError(e.message) } finally { setBusy(false) }
  }
  const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password'
  return <div className="auth-page"><section className="auth-brand-panel"><Link to="/login" className="brand auth-brand"><span className="brand-mark"><Sparkles size={21} /></span><span><strong>SkillSet <em>AI</em></strong><small>Learning &amp; Intelligence</small></span></Link><div className="auth-brand-copy"><span className="auth-overline">BUILD CAPABILITY. STRENGTHEN INSIGHT.</span><h1>Learning for better<br />statistical services.</h1><p>Discover competency insights and professional learning pathways designed for India's Official Statistical System.</p><div className="auth-stat"><div><b>Competency intelligence</b><span>Understand strengths and development needs</span></div><div><b>Curated learning</b><span>Find relevant courses and resources</span></div></div></div><div className="auth-disclaimer">Demonstration interface · Not an official Government of India service</div></section>
    <main className="auth-form-side"><div className="auth-form-wrap"><div className="auth-mobile-brand"><span className="brand-mark"><Sparkles size={20} /></span> SkillSet <em>AI</em></div><div className="eyebrow">{mode === 'register' ? 'LEARNER REGISTRATION' : mode === 'forgot' ? 'ACCOUNT RECOVERY' : 'LEARNER PORTAL'}</div><h2>{title}</h2><p className="auth-subtitle">{mode === 'login' ? 'Sign in with your work account to continue learning.' : mode === 'register' ? 'Register as a learner. Administrator roles are assigned only by authorized administrators.' : 'Enter your official email to request password recovery.'}</p>
      <form className="auth-form" onSubmit={submit}>
        {mode === 'register' && <><label>Full name<input className="form-control" name="name" required autoComplete="name" placeholder="Your full name" /></label><label>Department<input className="form-control" name="department" required placeholder="Department or office" /></label><label>Designation<input className="form-control" name="designation" required placeholder="Your designation" /></label><label>Job role<input className="form-control" name="jobRole" required placeholder="Your functional role" /></label><div className="form-grid-two"><label>Years of experience<input className="form-control" name="experienceYears" type="number" min="0" max="60" required /></label><label>Preferred language<select className="form-control" name="language"><option>English</option><option>Hindi</option></select></label></div><label>Educational qualifications<input className="form-control" name="qualifications" required placeholder="Highest qualification" /></label></>}
        <label>Official email<div className="input-icon-wrap"><Mail size={16} /><input className="form-control" name="email" type="email" required autoComplete="email" placeholder="name@department.gov.in" /></div></label>
        {mode !== 'forgot' && <label>Password<div className="input-icon-wrap"><LockKeyhole size={16} /><input className="form-control" name="password" type="password" required minLength="8" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="At least 8 characters" /></div></label>}
        {mode === 'register' && <label>Confirm password<input className="form-control" name="confirmPassword" type="password" required minLength="8" autoComplete="new-password" placeholder="Re-enter password" /></label>}
        {mode === 'login' && <div className="auth-options"><label className="checkbox-label"><input type="checkbox" /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>}
        {error && <ErrorState text={error} />}{success && <div className="success-message"><CheckCircle2 size={16} />{success}</div>}
        <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create learner account' : 'Send recovery instructions'}<ArrowRight size={16} /></button>
      </form>
      {mode === 'login' ? <p className="auth-switch">New to SkillSet AI? <Link to="/register">Create a learner account</Link></p> : <p className="auth-switch"><Link to="/login">Return to sign in</Link></p>}
      <div className="auth-integration-note"><ShieldCheck size={15} /> Secure authentication is provided by the connected backend. No password is stored by this frontend.</div>
    </div></main>
  </div>
}
