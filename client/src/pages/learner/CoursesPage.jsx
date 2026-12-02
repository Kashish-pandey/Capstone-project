import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CourseCard from '../../components/courses/CourseCard'
import DemoBanner from '../../components/common/DemoBanner'
import PageHeader from '../../components/common/PageHeader'
import ProviderBadge from '../../components/common/ProviderBadge'
import SearchInput from '../../components/common/SearchInput'
import Select from '../../components/common/Select'
import { DIFFICULTIES, DOMAINS, PROVIDERS } from '../../utils/constants'
import { fetchCourses } from '../../services/courseService'

export default function CoursesPage() {
  const [params] = useSearchParams()
  const [items, setItems] = useState([])
  const [query, setQuery] = useState(params.get('q') || '')
  const [domain, setDomain] = useState('all')
  const [provider, setProvider] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [sort, setSort] = useState('recommended')
  const [view, setView] = useState('grid')
  const [source, setSource] = useState('demo')

  useEffect(() => {
    fetchCourses().then((res) => {
      setItems(res.data)
      setSource(res.source)
    })
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const next = items.filter((course) => {
      const qOk =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.provider.toLowerCase().includes(q) ||
        course.domain.toLowerCase().includes(q)
      return (
        qOk &&
        (domain === 'all' || course.domain === domain) &&
        (provider === 'all' || course.provider === provider) &&
        (difficulty === 'all' || course.difficulty === difficulty)
      )
    })
    next.sort((a, b) => {
      if (sort === 'duration') return a.durationHours - b.durationHours
      if (sort === 'title') return a.title.localeCompare(b.title)
      return Number(b.recommended) - Number(a.recommended)
    })
    return next
  }, [items, query, domain, provider, difficulty, sort])

  return (
    <div>
      <DemoBanner source={source} />
      <PageHeader
        title="Course catalogue"
        description="Catalogue records include internal and sample provider listings. No external iGOT Karmayogi or NSSTA catalogue or enrolment API is connected."
      />
      <div className="mb-4 grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <div className="xl:col-span-2">
          <SearchInput id="course-search" value={query} onChange={setQuery} placeholder="Search courses" />
        </div>
        <Select id="c-domain" label="Domain" value={domain} onChange={setDomain} options={[{ value: 'all', label: 'All' }, ...Object.values(DOMAINS).map((d) => ({ value: d, label: d }))]} />
        <Select id="c-prov" label="Provider" value={provider} onChange={setProvider} options={[{ value: 'all', label: 'All' }, ...Object.values(PROVIDERS).map((d) => ({ value: d, label: d }))]} />
        <Select id="c-diff" label="Difficulty" value={difficulty} onChange={setDifficulty} options={[{ value: 'all', label: 'All' }, ...DIFFICULTIES.map((d) => ({ value: d, label: d }))]} />
        <Select
          id="c-sort"
          label="Sort"
          value={sort}
          onChange={setSort}
          options={[
            { value: 'recommended', label: 'Recommended first' },
            { value: 'title', label: 'Title' },
            { value: 'duration', label: 'Duration' },
          ]}
        />
      </div>
      <div className="mb-4 flex gap-2">
        <button type="button" className={`rounded-md border px-3 py-1.5 text-sm ${view === 'grid' ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`} onClick={() => setView('grid')}>
          Grid
        </button>
        <button type="button" className={`rounded-md border px-3 py-1.5 text-sm ${view === 'list' ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`} onClick={() => setView('list')}>
          List
        </button>
      </div>
      {view === 'grid' ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((course) => (
            <li key={course.id} className="flex flex-col gap-2 rounded-md border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-navy-dark">{course.title}</p>
                <p className="text-sm text-muted">
                  {course.domain} · {course.difficulty} · {course.durationHours}h
                </p>
              </div>
              <ProviderBadge provider={course.provider} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
