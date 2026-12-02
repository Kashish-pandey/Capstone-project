import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function ProfileMenu() {
  const { user, logout } = useAuth()
  const { push } = useToast()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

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
        className="flex items-center gap-2 rounded-md border border-line bg-white px-2 py-1.5"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded bg-navy text-xs font-semibold text-white">
          {user?.avatarInitials || 'U'}
        </span>
        <span className="hidden text-left text-sm sm:block">
          <span className="block font-medium text-ink">{user?.name}</span>
          <span className="block text-xs text-muted">
            {user?.role === 'admin' ? 'Administrator' : 'Learner'}{user?.demo ? ' (demo)' : ''}
          </span>
        </span>
      </button>
      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-56 rounded-md border border-line bg-white p-2 shadow-card">
          <p className="px-2 text-xs text-muted">{user?.department}</p>
          <button
            type="button"
            className="mt-2 w-full rounded-md px-2 py-2 text-left text-sm hover:bg-page"
            onClick={() => {
              setOpen(false)
              logout().then((result) => {
                if (result.error) {
                  push(`Server sign-out failed. The local session was cleared: ${result.error.message}`, 'error')
                }
                navigate('/login')
              })
            }}
          >
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  )
}
