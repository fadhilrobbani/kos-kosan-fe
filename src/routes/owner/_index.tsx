import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '../../hooks/use-auth'
import { Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/owner/_index')({
  component: OwnerIndex,
})

function OwnerIndex() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/owner/dashboard" />
  }

  return <Navigate to="/login" />
}