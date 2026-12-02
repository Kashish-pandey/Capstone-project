import { COURSES } from '../data/courses'
import { api, FORCE_DEMO, normalizeError, withDemoFallback } from './api'

export function fetchCourses() {
  return withDemoFallback(() => api.get('/courses'), () => COURSES)
}

export function fetchCourseById(id) {
  return withDemoFallback(
    () => api.get(`/courses/${id}`),
    () => COURSES.find((course) => course.id === id) || null,
  )
}

export async function updateCourseProgress(id, progress) {
  if (FORCE_DEMO) return { data: { courseId: id, progress, status: progress === 100 ? 'completed' : 'in_progress' }, source: 'demo' }
  try {
    const { data } = await api.put(`/courses/${id}/progress`, { progress })
    return { data, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error), source: 'api' }
  }
}
