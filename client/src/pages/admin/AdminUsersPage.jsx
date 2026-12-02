import { useEffect, useState } from 'react'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import { fetchUsers } from '../../services/userService'

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchUsers().then((result) => {
      setUsers(result.data)
      setSource(result.source)
    })
  }, [])

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="User management"
        description="Account and role administration is enforced by the backend. Public registration cannot create administrator accounts."
      />
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-muted">
              <tr>
                <th className="py-2">Name</th>
                <th>Department</th>
                <th>Role</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-line">
                  <td className="py-2">{user.name}</td>
                  <td>{user.department}</td>
                  <td>{user.role}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
