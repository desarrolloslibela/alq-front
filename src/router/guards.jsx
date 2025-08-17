import { useAuth } from '../hooks/useAuth'

export function RequireRole({ roles, children }) {
  const { role } = useAuth()
  if (!roles.includes(role)) return <p>Acceso denegado</p>
  return children
}
