import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardCheck,
  FileCheck,
  FileSpreadsheet,
  Gauge,
  GitCompare,
  LayoutDashboard,
  Library,
  LineChart,
  Radar,
  Route,
  Sparkles,
  Users,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { ADMIN_NAV, LEARNER_NAV } from '../../data/navigation'
import { APP_NAME } from '../../utils/constants'
import { classNames } from '../../utils/format'

const ICONS = {
  LayoutDashboard,
  Radar,
  GitCompare,
  Route,
  BookOpen,
  ClipboardCheck,
  Sparkles,
  LineChart,
  Bot,
  Gauge,
  BarChart3,
  Library,
  FileCheck,
  Users,
  FileSpreadsheet,
}

function NavGroup({ title, items, onNavigate }) {
  return (
    <div className="mb-5">
      <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">{title}</p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const Icon = ICONS[item.icon]
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                title={item.label}
                onClick={onNavigate}
                className={({ isActive }) =>
                  classNames(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition',
                    isActive ? 'bg-white/12 text-white' : 'text-white/75 hover:bg-white/8 hover:text-white',
                  )
                }
              >
                {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden /> : null}
                <span>{item.label}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Sidebar({ user, onNavigate }) {
  return (
    <div className="flex h-full flex-col bg-navy-dark text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-lg font-semibold tracking-tight">{APP_NAME}</p>
        <p className="mt-1 text-xs leading-snug text-white/60">Skill intelligence for official statistics</p>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary">
        <NavGroup title="Learning" items={LEARNER_NAV} onNavigate={onNavigate} />
        {user?.role === 'admin' ? <NavGroup title="Administration" items={ADMIN_NAV} onNavigate={onNavigate} /> : null}
      </nav>
      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-sm font-semibold">
            {user?.avatarInitials || 'U'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-xs text-white/55">{user?.designation}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
