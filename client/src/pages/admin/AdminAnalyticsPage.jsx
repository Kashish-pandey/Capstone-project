import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchAdminOverview } from '../../services/analyticsService'

export default function AdminAnalyticsPage() {
  const [data, setData] = useState(null)
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchAdminOverview().then((res) => {
      setData(res.data)
      setSource(res.source)
    })
  }, [])

  if (!data) return null

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader title="Workforce analytics" description="Department and assessment aggregates are calculated from stored platform records. Pre/post programme evaluation is not available without paired evaluation data." />
      <Card>
        <h2 className="mb-3 font-semibold">Training effectiveness</h2>
        {data.effectiveness.length ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.effectiveness}>
                <CartesianGrid stroke="#E1E8F0" vertical={false} />
                <XAxis dataKey="programme" tick={{ fontSize: 10 }} interval={0} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="pre" fill="#66758A" name="Pre" />
                <Bar dataKey="post" fill="#168C83" name="Post" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : <p className="rounded border border-line bg-page p-4 text-sm text-muted">No paired pre/post evaluation records are available.</p>}
      </Card>
      <Card className="mt-4">
        <h2 className="mb-3 font-semibold">Department completion</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-muted">
              <tr>
                <th className="py-2">Department</th>
                <th>Learners</th>
                <th>Competency</th>
                <th>Completion %</th>
              </tr>
            </thead>
            <tbody>
              {data.departments.map((row) => (
                <tr key={row.department} className="border-t border-line">
                  <td className="py-2">{row.department}</td>
                  <td>{row.learners}</td>
                  <td>{row.competency}</td>
                  <td>{row.completion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
