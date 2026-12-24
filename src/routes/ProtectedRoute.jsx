import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { currentUser, token } = useSelector((state) => state.auth)
  const location = useLocation()

  if (!currentUser || !token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }
  if (requireAdmin && currentUser.role !== 'admin') {
    return <Navigate to="/" replace />
  }
  return children
}
