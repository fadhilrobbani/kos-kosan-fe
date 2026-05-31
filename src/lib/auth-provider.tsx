'use client'

import { useState, useEffect, type ReactNode } from 'react'
import { AuthContext, type AuthState } from './auth-context'
import { getToken, getUser, setToken, setUser, clearAuth } from './auth-api'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [auth, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
  })
  const [isHydrated, setIsHydrated] = useState(false)

  // Load auth from cookie on mount
  useEffect(() => {
    const token = getToken()
    const user = getUser()

    if (token && user) {
      setAuthState({ token, user })
    }
    setIsHydrated(true)
  }, [])

  const setAuth = (newAuth: AuthState, expiresInSeconds?: number) => {
    setAuthState(newAuth)

    if (newAuth.token && newAuth.user) {
      // Store token in httpOnly cookie (secure)
      setToken(newAuth.token, expiresInSeconds)
      // Store user data separately (not sensitive)
      setUser(newAuth.user)
    } else {
      clearAuth()
    }
  }

  const value = {
    auth,
    setAuth,
    isAuthenticated: !!auth.token && !!auth.user,
  }

  // Don't render children until hydrated to prevent flash
  if (!isHydrated) {
    return <>{children}</>
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}