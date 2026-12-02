import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import ProgressBar from '../../components/common/ProgressBar'
import { fetchLearnerProgress } from '../../services/analyticsService'
import { fetchCourses } from '../../services/courseService'

export default function LearningProgressPage() {
  const [data, setData] = useState(null)
  const [source, setSource] = useState('demo')
  const [courses, setCourses] = useState([])

  useEffect(() => {
    Promise.all([fetchLearnerProgress(), fetchCourses()]).then(([res, courseRes]) => {
      setData(res.data)
      setSource(res.source === 'demo' || courseRes.source === 'demo' ? 'demo' : 'api')
      setCourses(courseRes.data)
    })
  }, [])

  if (!data) return null
  const completed = courses.filter((course) => course.status === 'completed' || course.progress === 100)

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader title="Learning progress" description="Progress reflects course updates, completed assessments, and competency records saved for this account." />
      <Card>
        <p className="text-sm text-muted">Overall learning progress</p>
        <ProgressBar value={data.overallPercent} label="Demo completion across active pathways" />
      </Card>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Weekly hours</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.weeklyHours}>
                <CartesianGrid stroke="#E1E8F0" vertical={false} />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#1D5FA7" name="Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Monthly activity</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyActivity}>
                <CartesianGrid stroke="#E1E8F0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="hours" stroke="#12345A" name="Hours" />
                <Line type="monotone" dataKey="assessments" stroke="#168C83" name="Assessments" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Assessment performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.assessmentPerformance}>
                <CartesianGrid stroke="#E1E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#168C83" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Competency improvements</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.competencyImprovements}>
                <CartesianGrid stroke="#E1E8F0" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="before" fill="#66758A" name="Before" />
                <Bar dataKey="after" fill="#1D5FA7" name="After" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Learning goals</h2>
          <div className="space-y-3">
            {data.goals.map((g) => (
              <ProgressBar key={g.id} value={(g.progress / g.target) * 100} label={g.label} />
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Completed courses</h2>
          <ul className="space-y-2 text-sm">
            {completed.map((c) => (
              <li key={c.id}>{c.title}</li>
            ))}
          </ul>
          <h3 className="mt-4 font-semibold">Achievements</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {data.achievements.map((a) => (
              <li key={a.id} className={a.earned ? 'text-ok' : 'text-muted'}>
                {a.label} {a.earned ? '(earned, demo)' : '(not yet)'}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
