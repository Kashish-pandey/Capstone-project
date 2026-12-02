import { Link } from 'react-router-dom'

const ACTIONS = [
  { to: '/competencies', label: 'Assess competencies' },
  { to: '/courses', label: 'Explore courses' },
  { to: '/quiz-studio', label: 'Generate AI quiz' },
  { to: '/learning-progress', label: 'View learning progress' },
]

export default function QuickActions() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {ACTIONS.map((action) => (
        <Link
          key={action.to}
          to={action.to}
          className="rounded-md border border-line bg-white px-3 py-3 text-sm font-medium text-navy hover:bg-page"
        >
          {action.label}
        </Link>
      ))}
    </div>
  )
}
