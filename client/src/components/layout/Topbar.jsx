import { Menu, Search } from 'lucide-react'
import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ADMIN_NAV, LEARNER_NAV } from '../../data/navigation'
import NotificationDropdown from './NotificationDropdown'
import ProfileMenu from './ProfileMenu'

export default function Topbar({ onMenu }) {
  const location = useLocation()
  const navigate = useNavigate()

  const title = useMemo(() => {
    const all = [...LEARNER_NAV, ...ADMIN_NAV]
    const match = all.find((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`))
    if (location.pathname.startsWith('/courses/')) return 'Course details'
    if (location.pathname.startsWith('/assessments/')) return 'Assessment'
    if (location.pathname.startsWith('/assessment-results/')) return 'Assessment results'
    return match?.label || 'SkillSet AI'
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-white/95 px-4 py-3 backdrop-blur">
      <button
        type="button"
        className="rounded-md border border-line p-2 text-navy lg:hidden"
        aria-label="Open navigation"
        onClick={onMenu}
      >
        <Menu className="h-4 w-4" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] uppercase tracking-[0.14em] text-muted">SkillSet AI</p>
        <h2 className="truncate text-base font-semibold text-navy-dark">{title}</h2>
      </div>
      <form
        className="hidden min-w-[220px] max-w-sm flex-1 md:block"
        onSubmit={(event) => {
          event.preventDefault()
          const q = new FormData(event.currentTarget).get('q')
          navigate(`/courses?q=${encodeURIComponent(String(q || ''))}`)
        }}
      >
        <label className="relative block">
          <span className="sr-only">Search courses</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            name="q"
            placeholder="Search courses"
            className="w-full rounded-md border border-line bg-page py-2 pl-9 pr-3 text-sm"
          />
        </label>
      </form>
      <NotificationDropdown />
      <ProfileMenu />
    </header>
  )
}
