import apiClient from './apiClient'

export async function getPublicCategories() {
  const response = await apiClient.get('/categories')
  return response.data?.data ?? []
}

export async function getFeaturedMenuItems() {
  const response = await apiClient.get('/menu', { params: { featured: true, limit: 3 } })
  return response.data?.data?.items ?? []
}
