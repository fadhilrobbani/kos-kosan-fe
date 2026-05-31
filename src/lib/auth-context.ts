import { createContext } from 'react'

export interface User {
  id: number
  uuid: string
  name: string
  email: string
  phone: string
  role: 'admin' | 'owner'
  avatar_url: string | null
  is_active: boolean
  email_verified_at: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface AuthState {
  user: User | null
  token: string | null
}

export interface AuthContextValue {
  auth: AuthState
  setAuth: (auth: AuthState, expiresInSeconds?: number) => void
  isAuthenticated: boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)