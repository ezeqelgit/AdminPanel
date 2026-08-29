import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAppSelector } from '@/hooks/store'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = useAppSelector((state) => state.authorization.user)
  const sessionChecked = useAppSelector(
    (state) => state.authorization.sessionChecked,
  )

  if (!sessionChecked) {
    return null
  }

  if (!user) {
    return <Navigate to="/Authorization" replace />
  }

  return children
}

export function GuestRoute({ children }: { children: ReactNode }) {
  const user = useAppSelector((state) => state.authorization.user)
  const sessionChecked = useAppSelector(
    (state) => state.authorization.sessionChecked,
  )

  if (!sessionChecked) {
    return null
  }

  if (user) {
    return <Navigate to="/AdminPanel/Posts" replace />
  }

  return children
}
