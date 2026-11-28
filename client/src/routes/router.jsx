import { createBrowserRouter } from 'react-router-dom'
import DevStatusPage from '../pages/public/DevStatusPage'

export const router = createBrowserRouter([
  { path: '/', element: <DevStatusPage /> },
  { path: '/dev/status', element: <DevStatusPage /> },
])
