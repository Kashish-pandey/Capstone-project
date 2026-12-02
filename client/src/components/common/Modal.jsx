import { useEffect } from 'react'
import Button from './Button'

export default function Modal({ open, title, children, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button type="button" className="absolute inset-0 bg-navy-dark/40" aria-label="Close dialog" onClick={onClose} />
      <div className="relative m-3 max-h-[90vh] w-full max-w-lg overflow-auto rounded-lg border border-line bg-white p-5 shadow-card">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 id="modal-title" className="text-lg font-semibold text-navy-dark">
            {title}
          </h2>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}
