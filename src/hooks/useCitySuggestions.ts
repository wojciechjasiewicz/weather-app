import { useEffect, useState } from 'react'

const API_KEY = import.meta.env.VITE_OWM_API_KEY

export interface CitySuggestion {
  label: string
  value: string
}

export function useCitySuggestions(query: string): CitySuggestion[] {
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([])

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([])
      return
    }

    const controller = new AbortController()
    const timer = setTimeout(() => {
      fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`,
        { signal: controller.signal },
      )
        .then((res) => res.json())
        .then((json) => {
          setSuggestions(
            json.map((item: { name: string; country: string; state?: string }) => {
              const label = [item.name, item.state, item.country].filter(Boolean).join(', ')
              return { label, value: label }
            }),
          )
        })
        .catch(() => {})
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return suggestions
}
