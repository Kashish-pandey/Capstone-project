import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import ProviderBadge from '../../components/common/ProviderBadge'
import { fetchCourses } from '../../services/courseService'

export default function AdminCoursesPage() {
  const [items, setItems] = useState([])
  const [source, setSource] = useState('demo')
  useEffect(() => {
    fetchCourses().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader title="Course management" description="Catalogue listings for demonstration. Publishing to iGOT/NSSTA is out of frontend scope." />
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-muted">
              <tr>
                <th className="py-2">Title</th>
                <th>Provider</th>
                <th>Domain</th>
                <th>Status</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody>
              {items.map((course) => (
                <tr key={course.id} className="border-t border-line">
                  <td className="py-2">{course.title}</td>
                  <td>
                    <ProviderBadge provider={course.provider} />
                  </td>
                  <td>{course.domain}</td>
                  <td>{course.status}</td>
                  <td>{course.durationHours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
