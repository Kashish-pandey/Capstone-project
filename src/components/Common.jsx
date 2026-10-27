import { useEffect } from 'react'
import { X, Search as SearchIcon, AlertCircle, Inbox } from 'lucide-react'

export function PageHeader({ eyebrow, title, description, actions }) {
  return <div className="page-header">
    <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>
    {actions && <div className="page-actions">{actions}</div>}
  </div>
}

export function StatCard({ icon: Icon, label, value, detail, tone = 'blue' }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div></article>
}

export function ProgressBar({ value = 0, target, tone = 'blue', label }) {
  const width = Math.max(0, Math.min(100, value))
  return <div className="progress-wrap" aria-label={label || `${width}% complete`}>
    <div className="progress-track"><span className={`progress-fill ${tone}`} style={{ width: `${width}%` }} /></div>
    {target !== undefined && <span className="progress-target">Target {target}%</span>}
  </div>
}

export function Badge({ children, tone = 'neutral' }) { return <span className={`badge ${tone}`}>{children}</span> }

export function SearchInput({ value, onChange, placeholder = 'Search...' }) {
  return <label className="search-input"><SearchIcon size={17} /><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /></label>
}

export function EmptyState({ title = 'Nothing here yet', text = 'There is no information to display right now.' }) {
  return <div className="empty-state"><span><Inbox size={22} /></span><strong>{title}</strong><p>{text}</p></div>
}

export function LoadingSkeleton({ rows = 3 }) {
  return <div className="loading-skeleton" aria-label="Loading content" role="status">{Array.from({ length: rows }, (_, index) => <span key={index} />)}</div>
}

export function ErrorState({ text }) {
  return <div className="error-state"><AlertCircle size={18} />{text}</div>
}

export function Modal({ title, children, onClose, footer }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
    <section className="modal" role="dialog" aria-modal="true" aria-label={title}>
      <header className="modal-header"><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></header>
      <div className="modal-body">{children}</div>{footer && <footer className="modal-footer">{footer}</footer>}
    </section>
  </div>
}
