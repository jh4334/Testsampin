import { useState, useEffect } from 'react'
import { STORAGE_KEYS } from '@/utils/storageKeys'

interface WeatherData {
  temp: number
  weatherCode: number
  fetchedAt: number
}

const CACHE_TTL = 30 * 60 * 1000

export function weatherIcon(code: number): string {
  if (code === 0) return '☀️'
  if (code <= 3) return '⛅'
  if (code <= 48) return '🌫️'
  if (code <= 67) return '🌧️'
  if (code <= 77) return '❄️'
  if (code <= 82) return '🌦️'
  return '⛈️'
}

export function useWeather(lat: number, lon: number, enabled: boolean) {
  const [weather, setWeather] = useState<WeatherData | null>(null)

  useEffect(() => {
    if (!enabled) return
    const cached = localStorage.getItem(STORAGE_KEYS.WEATHER_CACHE)
    if (cached) {
      const data = JSON.parse(cached) as WeatherData
      if (Date.now() - data.fetchedAt < CACHE_TTL) {
        setWeather(data)
        return
      }
    }

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    )
      .then((r) => r.json())
      .then((json) => {
        const d: WeatherData = {
          temp: Math.round(json.current_weather.temperature),
          weatherCode: json.current_weather.weathercode,
          fetchedAt: Date.now(),
        }
        setWeather(d)
        localStorage.setItem(STORAGE_KEYS.WEATHER_CACHE, JSON.stringify(d))
      })
      .catch(() => {/* ignore network errors */})
  }, [lat, lon, enabled])

  return weather
}
