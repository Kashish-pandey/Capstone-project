import { useCallback, useState } from 'react'

const KEY = 'skillset_local_progress'

function readStore() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

export function useLocalProgress() {
  const [store, setStore] = useState(readStore)

  const setProgress = useCallback((courseId, progress) => {
    setStore((current) => {
      const next = { ...current, [courseId]: progress }
      sessionStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { store, setProgress }
}
