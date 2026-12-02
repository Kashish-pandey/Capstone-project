import { PROVIDERS } from '../../utils/constants'
import Badge from './Badge'

export default function ProviderBadge({ provider }) {
  if (provider === PROVIDERS.IGOT) return <Badge tone="brand">{provider}</Badge>
  if (provider === PROVIDERS.NSSTA) return <Badge tone="teal">{provider}</Badge>
  return <Badge tone="navy">{provider}</Badge>
}
