import { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchAdminOverview } from '../../services/analyticsService'
import { downloadTextFile, toCsv } from '../../utils/format'

export default function AdminReportsPage() {
  const [data, setData] = useState(null)
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchAdminOverview().then((res) => {
      setData(res.data)
      setSource(res.source)
    })
  }, [])

  if (!data) return null

  function exportCsv() {
    downloadTextFile('skillset-ai-demo-departments.csv', toCsv(data.departments))
  }

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Reports"
        description="CSV export and print layout use platform aggregates. They are not an official statistical release."
        actions={
          <>
            <Button variant="secondary" onClick={exportCsv}>
              Export CSV
            </Button>
            <Button variant="secondary" onClick={() => window.print()}>
              Print report
            </Button>
          </>
        }
      />
      <Card className="print:shadow-none">
        <h2 className="mb-3 font-semibold">Department summary</h2>
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted">
            <tr>
              <th className="py-2">Department</th>
              <th>Learners</th>
              <th>Competency</th>
              <th>Completion</th>
            </tr>
          </thead>
          <tbody>
            {data.departments.map((row) => (
              <tr key={row.department} className="border-t border-line">
                <td className="py-2">{row.department}</td>
                <td>{row.learners}</td>
                <td>{row.competency}</td>
                <td>{row.completion}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
