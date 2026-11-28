import { createBrowserRouter } from 'react-router-dom'
import DevStatusPage from '../pages/public/DevStatusPage'
import HomePage from '../pages/public/HomePage'
import PublicLayout from '../components/layout/PublicLayout'

export const router = createBrowserRouter([
  { path: '/', element: <PublicLayout><HomePage /></PublicLayout> },
  { path: '/dev/status', element: <DevStatusPage /> },
])
