import axios from 'axios'
import { apiBaseUrl } from '../config/api'

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export default apiClient
