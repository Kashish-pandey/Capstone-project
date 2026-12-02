import { PATHWAYS } from '../data/pathways'
import { api, FORCE_DEMO, normalizeError, withDemoFallback } from './api'

export function fetchPathways() {
  return withDemoFallback(() => api.get('/learning-pathways'), () => PATHWAYS)
}

export function fetchPathwayById(id) {
  return withDemoFallback(
    () => api.get(`/learning-pathways/${id}`),
    () => PATHWAYS.find((path) => path.id === id) || null,
  )
}

export async function updatePathwayProgress(id, progress) {
  if (FORCE_DEMO) return { data: { pathwayId: id, progress, status: progress === 100 ? 'completed' : 'in_progress' }, source: 'demo' }
  try {
    const { data } = await api.put(`/learning-pathways/${id}/progress`, { progress })
    return { data, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error), source: 'api' }
  }
}
