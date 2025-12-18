import { useEffect, useState } from 'react'
import { totalDays } from '../data/bootcampData'

const STORAGE_KEY = 'bootcamp_progress_v1'

function getInitialState() {
  if (typeof window === 'undefined') {
    return {
      completedDays: [],
      reflections: {},
      lastUpdated: null,
    }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {
        completedDays: [],
        reflections: {},
        lastUpdated: null,
      }
    }

    const parsed = JSON.parse(raw)
    return {
      completedDays: Array.isArray(parsed.completedDays)
        ? parsed.completedDays
        : [],
      reflections:
        parsed.reflections && typeof parsed.reflections === 'object'
          ? parsed.reflections
          : {},
      lastUpdated: parsed.lastUpdated ?? null,
    }
  } catch {
    return {
      completedDays: [],
      reflections: {},
      lastUpdated: null,
    }
  }
}

export function useBootcampProgress() {
  const [state, setState] = useState(getInitialState)

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const markDayCompleted = (dayId) => {
    setState((prev) => {
      const exists = prev.completedDays.includes(dayId)
      const completedDays = exists
        ? prev.completedDays
        : [...prev.completedDays, dayId].sort((a, b) => a - b)
      return {
        ...prev,
        completedDays,
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const unmarkDayCompleted = (dayId) => {
    setState((prev) => ({
      ...prev,
      completedDays: prev.completedDays.filter((id) => id !== dayId),
      lastUpdated: new Date().toISOString(),
    }))
  }

  const toggleDayCompleted = (dayId) => {
    setState((prev) => {
      const exists = prev.completedDays.includes(dayId)
      const completedDays = exists
        ? prev.completedDays.filter((id) => id !== dayId)
        : [...prev.completedDays, dayId].sort((a, b) => a - b)

      return {
        ...prev,
        completedDays,
        lastUpdated: new Date().toISOString(),
      }
    })
  }

  const saveReflection = (dayId, text) => {
    setState((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [dayId]: text,
      },
      lastUpdated: new Date().toISOString(),
    }))
  }

  const getReflection = (dayId) => state.reflections[dayId] ?? ''

  const progress =
    totalDays > 0 ? (state.completedDays.length / totalDays) * 100 : 0

  return {
    ...state,
    progress,
    markDayCompleted,
    unmarkDayCompleted,
    toggleDayCompleted,
    saveReflection,
    getReflection,
  }
}


