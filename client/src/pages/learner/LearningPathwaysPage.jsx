import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import ProgressBar from '../../components/common/ProgressBar'
import ProviderBadge from '../../components/common/ProviderBadge'
import Select from '../../components/common/Select'
import Button from '../../components/common/Button'
import { DOMAINS, DIFFICULTIES, PROVIDERS } from '../../utils/constants'
import { fetchPathways, updatePathwayProgress } from '../../services/learningPathService'
import { useToast } from '../../context/ToastContext'

export default function LearningPathwaysPage() {
  const [items, setItems] = useState([])
  const [domain, setDomain] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [provider, setProvider] = useState('all')
  const [duration, setDuration] = useState('all')
  const [source, setSource] = useState('demo')
  const location = useLocation()
  const { push } = useToast()
  async function completeStep(path) {
    const next = Math.min(100, path.progress + 25)
    if (source === 'api') {
      const result = await updatePathwayProgress(path.id, next)
      if (result.error) {
        push(result.error.message, 'error')
        return
      }
      setItems((current) => current.map((item) => item.id === path.id
        ? { ...item, progress: result.data.progress, status: result.data.status }
        : item))
      push('Learning pathway progress saved.', 'success')
      return
    }
    setItems((current) => current.map((item) => item.id === path.id
      ? { ...item, progress: next, status: next === 100 ? 'completed' : 'in_progress' }
      : item))
    push('Local demo progress noted. No external course enrolment was sent.', 'success')
  }

  useEffect(() => {
    fetchPathways().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const domainOk = domain === 'all' || item.domain === domain
        const diffOk = difficulty === 'all' || item.difficulty === difficulty
        const provOk = provider === 'all' || item.provider === provider
        const durOk =
          duration === 'all' ||
          (duration === 'short' && item.durationHours <= 10) ||
          (duration === 'medium' && item.durationHours > 10 && item.durationHours <= 20) ||
          (duration === 'long' && item.durationHours > 20)
        return domainOk && diffOk && provOk && durOk
      }),
    [items, domain, difficulty, provider, duration],
  )

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Personalized learning pathways"
        description="Pathways are matched to competency needs. Progress is recorded in this account and does not enrol you on iGOT or NSSTA."
      />
      <div className="mb-4 grid gap-3 md:grid-cols-4">
        <Select id="path-domain" label="Domain" value={domain} onChange={setDomain} options={[{ value: 'all', label: 'All domains' }, ...Object.values(DOMAINS).map((d) => ({ value: d, label: d }))]} />
        <Select id="path-diff" label="Difficulty" value={difficulty} onChange={setDifficulty} options={[{ value: 'all', label: 'All' }, ...DIFFICULTIES.map((d) => ({ value: d, label: d }))]} />
        <Select id="path-prov" label="Provider" value={provider} onChange={setProvider} options={[{ value: 'all', label: 'All providers' }, ...Object.values(PROVIDERS).map((d) => ({ value: d, label: d }))]} />
        <Select
          id="path-dur"
          label="Duration"
          value={duration}
          onChange={setDuration}
          options={[
            { value: 'all', label: 'Any' },
            { value: 'short', label: 'Up to 10 hours' },
            { value: 'medium', label: '11–20 hours' },
            { value: 'long', label: 'Over 20 hours' },
          ]}
        />
      </div>
      <div className="space-y-4">
        {filtered.map((path) => (
          <Card key={path.id} id={path.id} className={location.hash === `#${path.id}` ? 'ring-2 ring-brand/30' : ''}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-navy-dark">{path.title}</h2>
                <p className="mt-1 text-sm text-muted">{path.goal}</p>
              </div>
              <ProviderBadge provider={path.provider} />
            </div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted">Competencies</dt>
                <dd>{path.competencies.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-muted">Prerequisites</dt>
                <dd>{path.prerequisites.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-muted">Duration / status</dt>
                <dd>
                  {path.durationHours} hours · {path.status.replace('_', ' ')}
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <ProgressBar value={path.progress} label="Pathway progress (demo)" />
            </div>
            <ol className="mt-4 flex flex-wrap gap-2">
              {path.milestones.map((m) => (
                <li key={m.id} className={`rounded-md px-2 py-1 text-xs ${m.done ? 'bg-ok/10 text-ok' : 'bg-page text-muted'}`}>
                  {m.label}
                </li>
              ))}
            </ol>
            <ol className="mt-4 space-y-2 border-l border-line pl-4 text-sm">
              {path.sequence.map((step) => (
                <li key={step.id}>
                  {step.title} — <span className="text-muted">{step.status.replace('_', ' ')}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm font-medium text-navy">Next recommended action: {path.nextAction}</p>
            <Button
              className="mt-3"
              onClick={() => completeStep(path)}
            >
              {source === 'api' ? 'Mark step complete' : 'Mark local demo step complete'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
