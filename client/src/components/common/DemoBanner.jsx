import { DEMO_NOTICE } from '../../utils/constants'

export default function DemoBanner({ source }) {
  if (source === 'api') return null
  return (
    <p className="mb-4 rounded-md border border-line bg-white px-3 py-2 text-xs text-muted">{DEMO_NOTICE}</p>
  )
}
