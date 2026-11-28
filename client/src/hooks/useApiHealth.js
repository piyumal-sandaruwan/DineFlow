import { useCallback, useEffect, useState } from 'react'
import { getApiHealth } from '../services/healthService'

export function useApiHealth() {
  const [health, setHealth] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setStatus('loading')
    setError('')
    try {
      const result = await getApiHealth()
      if (!result?.success || !result?.data) {
        throw new Error('The API returned an unexpected health response.')
      }
      setHealth(result.data)
      setStatus('success')
    } catch (requestError) {
      setHealth(null)
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          'Unable to reach the backend API.',
      )
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { health, status, error, refresh }
}
