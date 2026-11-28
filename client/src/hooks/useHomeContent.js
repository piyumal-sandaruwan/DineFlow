import { useEffect, useState } from 'react'
import { getFeaturedMenuItems, getPublicCategories } from '../services/menuService'

export function useHomeContent() {
  const [content, setContent] = useState({ categories: [], featuredItems: [] })
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadHomeContent() {
      setStatus('loading')
      setError('')
      try {
        const [categories, featuredItems] = await Promise.all([
          getPublicCategories(),
          getFeaturedMenuItems(),
        ])
        if (active) {
          setContent({ categories, featuredItems })
          setStatus('success')
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.response?.data?.message || requestError.message || 'Unable to load restaurant content.')
          setStatus('error')
        }
      }
    }

    loadHomeContent()
    return () => { active = false }
  }, [])

  return { ...content, status, error }
}
