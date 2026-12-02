import { COMPETENCIES, PRIORITY_GAPS, RADAR_COMPETENCIES } from '../data/competencies'
import { api, withDemoFallback } from './api'

export function fetchCompetencies() {
  return withDemoFallback(() => api.get('/competencies'), () => COMPETENCIES)
}

export function fetchRadarCompetencies() {
  return withDemoFallback(() => api.get('/competencies/radar'), () => RADAR_COMPETENCIES)
}

export function fetchPriorityGaps() {
  return withDemoFallback(() => api.get('/competencies/gaps/priority'), () => PRIORITY_GAPS)
}
