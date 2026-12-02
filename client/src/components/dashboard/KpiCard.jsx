import Card from '../common/Card'

export default function KpiCard({ icon: Icon, label, value, description, indicator }) {
  return (
    <Card className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy/8 text-navy">
        {Icon ? <Icon className="h-5 w-5" aria-hidden /> : null}
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
        <p className="mt-1 text-2xl font-semibold text-navy-dark">{value}</p>
        <p className="mt-1 text-sm text-muted">{description}</p>
        <p className="mt-2 text-xs font-medium text-teal">{indicator}</p>
      </div>
    </Card>
  )
}
