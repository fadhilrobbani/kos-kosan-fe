'use client'

import { useContext } from 'react'
import { AuthContext } from '#/lib/auth-context'

export function useAuth() {
  const context = useContext(AuthContext)

  // Return null context if not available (SSR)
  if (!context) {
    return {
      auth: { user: null, token: null },
      setAuth: () => {},
      isAuthenticated: false,
    }
  }

  return context
}