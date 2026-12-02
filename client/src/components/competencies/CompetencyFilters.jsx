import SearchInput from '../common/SearchInput'
import Select from '../common/Select'
import { DOMAINS } from '../../utils/constants'

export default function CompetencyFilters({ query, onQuery, domain, onDomain }) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row">
      <SearchInput id="competency-search" value={query} onChange={onQuery} placeholder="Search competencies" />
      <Select
        id="domain-filter"
        label="Domain"
        value={domain}
        onChange={onDomain}
        className="sm:w-64"
        options={[{ value: 'all', label: 'All domains' }, ...Object.values(DOMAINS).map((d) => ({ value: d, label: d }))]}
      />
    </div>
  )
}
