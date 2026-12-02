import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchAdminOverview } from '../../services/analyticsService'

const PIE_COLORS = ['#12345A', '#1D5FA7', '#168C83', '#66758A']

export default function AdminDashboardPage() {
  const [data, setData] = useState(null)
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchAdminOverview().then((res) => {
      setData(res.data)
      setSource(res.source)
    })
  }, [])

  if (!data) return null
  const { kpis, departments, distribution, shortages } = data

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Admin dashboard"
        description="Aggregated learner, course, assessment, and competency records. Access is enforced by backend administrator authorization."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-xs uppercase text-muted">Total learners</p>
          <p className="text-2xl font-semibold">{kpis.totalLearners}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">Active learners</p>
          <p className="text-2xl font-semibold">{kpis.activeLearners}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">Training completion</p>
          <p className="text-2xl font-semibold">{kpis.trainingCompletion}%</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">Average competency</p>
          <p className="text-2xl font-semibold">{kpis.averageCompetency}</p>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Department comparison</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departments}>
                <CartesianGrid stroke="#E1E8F0" vertical={false} />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="competency" fill="#1D5FA7" name="Avg competency" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 font-semibold">Competency distribution</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} dataKey="count" nameKey="band" innerRadius={50} outerRadius={90} label>
                  {distribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="mb-3 font-semibold">Priority skill shortages</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-muted">
              <tr>
                <th className="py-2">Skill</th>
                <th>Average gap</th>
                <th>Learners below target</th>
              </tr>
            </thead>
            <tbody>
              {shortages.map((row) => (
                <tr key={row.skill} className="border-t border-line">
                  <td className="py-2">{row.skill}</td>
                  <td>{row.gapAvg}</td>
                  <td>{row.learners}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
