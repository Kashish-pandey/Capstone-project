import { motion } from 'framer-motion'
import { BookCheck, Clock3, Gauge, Target } from 'lucide-react'
import { useEffect, useState } from 'react'
import ActivityTimeline from '../../components/dashboard/ActivityTimeline'
import KpiCard from '../../components/dashboard/KpiCard'
import LearningJourney from '../../components/dashboard/LearningJourney'
import QuickActions from '../../components/dashboard/QuickActions'
import SkillGapList from '../../components/dashboard/SkillGapList'
import CompetencyRadar from '../../components/charts/CompetencyRadar'
import CourseCard from '../../components/courses/CourseCard'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import { useAuth } from '../../context/AuthContext'
import { fetchActivities, fetchDashboardKpis } from '../../services/analyticsService'
import { fetchPriorityGaps, fetchRadarCompetencies } from '../../services/competencyService'
import { fetchCourses } from '../../services/courseService'

export default function DashboardPage() {
  const { user } = useAuth()
  const [kpis, setKpis] = useState(null)
  const [radar, setRadar] = useState([])
  const [gaps, setGaps] = useState([])
  const [courses, setCourses] = useState([])
  const [activity, setActivity] = useState([])
  const [source, setSource] = useState('demo')

  useEffect(() => {
    let cancelled = false
    async function load() {
      const [kpiRes, radarRes, gapRes, courseRes, actRes] = await Promise.all([
        fetchDashboardKpis(),
        fetchRadarCompetencies(),
        fetchPriorityGaps(),
        fetchCourses(),
        fetchActivities(),
      ])
      if (cancelled) return
      setKpis(kpiRes.data)
      setRadar(radarRes.data)
      setGaps(gapRes.data)
      setCourses(courseRes.data.filter((course) => course.recommended).slice(0, 4))
      setActivity(actRes.data)
      setSource([kpiRes, radarRes, gapRes, courseRes, actRes].some((item) => item.source === 'demo') ? 'demo' : 'api')
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div data-testid="learner-dashboard">
      <DemoBanner source={source} />
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <div className="mb-6">
          <p className="text-sm text-muted">Good day</p>
          <h1 className="text-2xl font-semibold text-navy-dark">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {user?.designation} · {user?.department}
            {user?.demo ? <span className="ml-2 rounded bg-page px-2 py-0.5 text-xs">Demo learner profile</span> : null}
          </p>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={Gauge}
          label="Overall competency score"
          value={kpis ? `${kpis.overallCompetency}` : '—'}
          description="Average across mapped competency domains"
          indicator={source === 'demo' ? `+${kpis?.overallDelta || 0} vs demo snapshot` : 'Current recorded average'}
        />
        <KpiCard
          icon={Target}
          label="Identified skill gaps"
          value={kpis?.skillGaps ?? '—'}
          description="Competencies below the target band"
          indicator={source === 'demo' ? `${kpis?.skillGapsDelta || 0} vs demo snapshot` : 'Based on recorded scores'}
        />
        <KpiCard
          icon={BookCheck}
          label="Courses completed"
          value={kpis?.coursesCompleted ?? '—'}
          description="Completed in this account"
          indicator={source === 'demo' ? `+${kpis?.coursesCompletedDelta || 0} this quarter (demo)` : 'Recorded completions'}
        />
        <KpiCard
          icon={Clock3}
          label="Learning hours"
          value={kpis?.learningHours ?? '—'}
          description="Tracked learning time"
          indicator={source === 'demo' ? `+${kpis?.learningHoursDelta || 0} hours this month (demo)` : 'Recorded learning time'}
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <h2 className="text-lg font-semibold text-navy-dark">Competency overview</h2>
          <p className="mt-1 text-sm text-muted">
            Current versus target scores on five clustered domains, calculated from this account's recorded competency values.
          </p>
          <CompetencyRadar data={radar} />
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-navy-dark">Priority skill gaps</h2>
          <p className="mt-1 mb-4 text-sm text-muted">Gap = max(0, target − current). Priority is derived from gap size.</p>
          <SkillGapList items={gaps} />
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="text-lg font-semibold text-navy-dark">Recommended learning</h2>
        <p className="mt-1 mb-4 text-sm text-muted">Sample and internal catalogue records; no external provider API or enrolment is connected.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Card>

      <Card className="mt-4">
        <h2 className="mb-4 text-lg font-semibold text-navy-dark">Learning journey</h2>
        <LearningJourney />
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-navy-dark">Recent activity</h2>
          <ActivityTimeline items={activity} />
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-navy-dark">Quick actions</h2>
          <QuickActions />
        </Card>
      </div>
    </div>
  )
}
