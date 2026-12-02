import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../../components/common/Card'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import PriorityBadge from '../../components/common/PriorityBadge'
import SearchInput from '../../components/common/SearchInput'
import Select from '../../components/common/Select'
import { DOMAINS } from '../../utils/constants'
import { calculateGap, filterCompetencies, gapSeverity } from '../../utils/competency'
import { fetchCompetencies } from '../../services/competencyService'

export default function SkillGapsPage() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [domain, setDomain] = useState('all')
  const [priority, setPriority] = useState('all')
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchCompetencies().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  const withGap = useMemo(
    () =>
      items.map((item) => {
        const gap = calculateGap(item.targetScore, item.currentScore)
        return { ...item, gap, severity: gapSeverity(gap) }
      }),
    [items],
  )

  const filtered = useMemo(
    () => filterCompetencies(withGap, { query, domain, priority }),
    [withGap, query, domain, priority],
  )

  const openGaps = withGap.filter((item) => item.gap > 0)
  const chartData = useMemo(() => {
    return Object.values(DOMAINS).map((d) => {
      const subset = withGap.filter((item) => item.domain === d)
      const current = subset.length ? Math.round(subset.reduce((s, i) => s + i.currentScore, 0) / subset.length) : 0
      const target = subset.length ? Math.round(subset.reduce((s, i) => s + i.targetScore, 0) / subset.length) : 0
      return { domain: d.replace(' and ', ' & '), current, target }
    })
  }, [withGap])

  const priorityCounts = {
    high: openGaps.filter((i) => i.severity === 'high').length,
    medium: openGaps.filter((i) => i.severity === 'medium').length,
    low: openGaps.filter((i) => i.severity === 'low').length,
  }

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Skill gap analysis"
        description="Gaps are calculated as max(0, targetScore − currentScore) from this account's recorded competency values."
      />
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <p className="text-xs uppercase text-muted">Open gaps</p>
          <p className="mt-1 text-2xl font-semibold">{openGaps.length}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">High priority</p>
          <p className="mt-1 text-2xl font-semibold">{priorityCounts.high}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">Medium</p>
          <p className="mt-1 text-2xl font-semibold">{priorityCounts.medium}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase text-muted">Low</p>
          <p className="mt-1 text-2xl font-semibold">{priorityCounts.low}</p>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="mb-4 font-semibold text-navy-dark">Current versus target by domain</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid stroke="#E1E8F0" vertical={false} />
              <XAxis dataKey="domain" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="current" name="Current" fill="#1D5FA7" />
              <Bar dataKey="target" name="Target" fill="#168C83" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <div className="mt-4 flex flex-col gap-3 lg:flex-row">
        <SearchInput id="gap-search" value={query} onChange={setQuery} placeholder="Search competencies" />
        <Select
          id="gap-domain"
          label="Domain"
          value={domain}
          onChange={setDomain}
          className="lg:w-56"
          options={[{ value: 'all', label: 'All domains' }, ...Object.values(DOMAINS).map((d) => ({ value: d, label: d }))]}
        />
        <Select
          id="gap-priority"
          label="Priority"
          value={priority}
          onChange={setPriority}
          className="lg:w-44"
          options={[
            { value: 'all', label: 'All priorities' },
            { value: 'high', label: 'High' },
            { value: 'medium', label: 'Medium' },
            { value: 'low', label: 'Low' },
            { value: 'met', label: 'Target met' },
          ]}
        />
      </div>
      <div className="mt-4 overflow-x-auto rounded-md border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-page text-xs uppercase text-muted">
            <tr>
              <th className="px-3 py-2">Competency</th>
              <th className="px-3 py-2">Domain</th>
              <th className="px-3 py-2">Current</th>
              <th className="px-3 py-2">Target</th>
              <th className="px-3 py-2">Gap</th>
              <th className="px-3 py-2">Priority</th>
              <th className="px-3 py-2">Next step</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-3 py-2 font-medium">{item.name}</td>
                <td className="px-3 py-2">{item.domain}</td>
                <td className="px-3 py-2">{item.currentScore}</td>
                <td className="px-3 py-2">{item.targetScore}</td>
                <td className="px-3 py-2">{item.gap}</td>
                <td className="px-3 py-2">
                  <PriorityBadge severity={item.severity} />
                </td>
                <td className="px-3 py-2">
                  {item.gap > 0 ? (
                    <Link className="text-brand underline" to="/learning-pathways">
                      View pathway
                    </Link>
                  ) : (
                    'Maintain'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
