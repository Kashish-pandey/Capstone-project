import { useEffect, useMemo, useState } from 'react'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import ProgressBar from '../../components/common/ProgressBar'
import CompetencyFilters from '../../components/competencies/CompetencyFilters'
import { calculateGap, competencyLevel, filterCompetencies } from '../../utils/competency'
import { formatDate } from '../../utils/format'
import { fetchCompetencies } from '../../services/competencyService'

export default function CompetenciesPage() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [domain, setDomain] = useState('all')
  const [selected, setSelected] = useState(null)
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchCompetencies().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  const filtered = useMemo(() => filterCompetencies(items, { query, domain }), [items, query, domain])

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="My competencies"
        description="Scores and targets are calculated from the competency records associated with this learner account."
      />
      <CompetencyFilters query={query} onQuery={setQuery} domain={domain} onDomain={setDomain} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const gap = calculateGap(item.targetScore, item.currentScore)
          return (
            <button
              key={item.id}
              type="button"
              className="text-left"
              onClick={() => setSelected(item)}
            >
              <Card className="h-full hover:border-brand/40">
                <p className="text-xs uppercase tracking-wide text-muted">{item.domain}</p>
                <h2 className="mt-1 font-semibold text-navy-dark">{item.name}</h2>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-muted">Current</p>
                    <p className="font-semibold">{item.currentScore}</p>
                  </div>
                  <div>
                    <p className="text-muted">Target</p>
                    <p className="font-semibold">{item.targetScore}</p>
                  </div>
                  <div>
                    <p className="text-muted">Gap</p>
                    <p className="font-semibold">{gap}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <ProgressBar value={item.currentScore} label={competencyLevel(item.currentScore)} />
                </div>
                <p className="mt-2 text-xs text-muted">Last assessed {formatDate(item.lastAssessed)}</p>
              </Card>
            </button>
          )
        })}
      </div>
      <Modal open={Boolean(selected)} title={selected?.name} onClose={() => setSelected(null)}>
        {selected ? (
          <div className="space-y-2 text-sm">
            <p className="text-muted">{selected.domain}</p>
            <p>{selected.description}</p>
            <p>Current score: {selected.currentScore}</p>
            <p>Target score: {selected.targetScore}</p>
            <p>Gap: {calculateGap(selected.targetScore, selected.currentScore)}</p>
            <p>Level: {competencyLevel(selected.currentScore)}</p>
            <p>Last assessed: {formatDate(selected.lastAssessed)}</p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
