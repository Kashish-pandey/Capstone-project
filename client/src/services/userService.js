import { WORKFORCE_USERS } from '../data/demoUsers'
import { api, withDemoFallback } from './api'

export function fetchUsers() {
  return withDemoFallback(() => api.get('/users'), () => WORKFORCE_USERS)
}
