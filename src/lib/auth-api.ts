import type { User } from './auth-context'

const API_BASE = 'https://koskosan.ojinozenin.my.id'
// const API_BASE = import.meta.env.VITE_API_URL || 'https://koskosan.ojinozenin.my.id'

export interface LoginResponse {
  success: boolean
  message: string
  data?: {
    user: User
    token: string
    token_type: string
    expires_in: number
  }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const formData = new URLSearchParams()
  formData.append('email', email)
  formData.append('password', password)

  const response = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: formData.toString(),
  })

  if (!response.ok) {
    let message = 'Terjadi kesalahan saat login'
    try {
      const errorJson = await response.json()
      message = errorJson.message || message
    } catch {}
    throw new Error(message)
  }

  const result = (await response.json()) as LoginResponse
  if (!result.success) {
    throw new Error(result.message || 'Login gagal')
  }

  return result
}

export interface RegisterPayload {
  name: string
  email: string
  phone?: string
  password: string
  password_confirmation: string
  role?: 'owner' | 'tenant'
}

export async function registerUser(payload: RegisterPayload): Promise<LoginResponse> {
  const formData = new URLSearchParams()
  formData.append('name', payload.name)
  formData.append('email', payload.email)
  if (payload.phone) formData.append('phone', payload.phone)
  formData.append('password', payload.password)
  formData.append('password_confirmation', payload.password_confirmation)
  if (payload.role) formData.append('role', payload.role)

  const response = await fetch(`${API_BASE}/api/v1/auth/register`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: formData.toString(),
  })

  if (!response.ok) {
    let message = 'Terjadi kesalahan saat pendaftaran'
    try {
      const errorJson = await response.json()
      message = errorJson.message || message
    } catch {}
    throw new Error(message)
  }

  const result = (await response.json()) as LoginResponse
  if (!result.success) {
    throw new Error(result.message || 'Pendaftaran gagal')
  }

  return result
}

export async function logout(): Promise<{ success: boolean; message: string }> {
  try {
    const token = getToken()
    if (token) {
      await fetch(`${API_BASE}/api/v1/auth/logout`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
    }
    clearAuth()
    return { success: true, message: 'Logout successful' }
  } catch (error) {
    console.error('Logout error:', error)
    return { success: false, message: 'Terjadi kesalahan saat logout' }
  }
}

// Auth storage helpers - prefer httpOnly cookies when backend supports them
export function setToken(token: string, expiresInSeconds: number = 3600): void {
  if (typeof document !== 'undefined') {
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `auth_token=${token}; path=/; max-age=${expiresInSeconds}; SameSite=Lax${secureFlag}`
  }
}

export function getToken(): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(/auth_token=([^;]+)/)
  return match ? match[1] : null
}

export function getUser(): User | null {
  if (typeof window === 'undefined') return null
  const userStr = localStorage.getItem('auth_user')
  return userStr ? JSON.parse(userStr) : null
}

export function setUser(user: User): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_user', JSON.stringify(user))
  }
}

export function clearAuth(): void {
  if (typeof document !== 'undefined') {
    document.cookie = 'auth_token=; path=/; max-age=0'
  }
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_user')
  }
}