import { Bell } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NOTIFICATIONS } from '../../data/activities'
import { formatDate } from '../../utils/format'

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const unread = NOTIFICATIONS.filter((item) => !item.read).length

  useEffect(() => {
    const onClick = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="relative rounded-md border border-line bg-white p-2 text-navy"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Notifications"
        onClick={() => setOpen((value) => !value)}
      >
        <Bell className="h-4 w-4" />
        {unread ? (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] text-white">
            {unread}
          </span>
        ) : null}
      </button>
      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-[min(100vw-2rem,320px)] rounded-md border border-line bg-white p-2 shadow-card">
          <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted">Notifications</p>
          <ul className="max-h-72 overflow-auto">
            {NOTIFICATIONS.map((item) => (
              <li key={item.id} className="border-t border-line px-2 py-2 text-sm">
                <p className="font-medium text-ink">{item.title}</p>
                <p className="text-xs text-muted">{item.body}</p>
                <p className="mt-1 text-[11px] text-muted">{formatDate(item.at)}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
