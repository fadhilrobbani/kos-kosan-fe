import { getToken } from './auth-api'

const API_BASE = 'https://koskosan.ojinozenin.my.id'

// ─── Types ─────────────────────────────────────────────────────────────────

export interface Property {
  id: number
  uuid: string
  owner_id: number
  name: string
  slug: string
  address: string
  province: string
  city: string
  district: string
  postal_code: string
  latitude: string
  longitude: string
  description: string
  thumbnail_url: string | null
  featured_image_url: string | null
  short_description: string | null
  type: 'kost_putra' | 'kost_putri' | 'kost_mixed' | 'apartemen'
  total_rooms: number
  is_active: boolean
  show_in_marketplace: boolean
  is_featured: boolean
  min_monthly_price: string | null
  max_monthly_price: string | null
  rating: string | null
  total_reviews: number
  view_count: number
  created_at: string
  updated_at: string
  rooms?: Room[]
}

export interface Room {
  id: number
  uuid: string
  property_id: number
  building_id: number
  room_number: string
  floor: number
  type: 'standard' | 'medium' | 'premium'
  size_sqm: string
  capacity: number
  monthly_price: string
  electricity_price: string
  water_price: string
  internet_price: string
  other_price: string
  deposit_amount: string
  status: 'available' | 'occupied' | 'maintenance' | 'booked'
  is_active: boolean
  is_show_public: boolean
  slot_available: number | null
  created_at: string
  updated_at: string
  facilities?: Facility[]
}

export interface Facility {
  id: number
  name: string
  icon: string
  category: string
  is_active: boolean
}

export interface PaginatedResponse<T> {
  current_page: number
  data: T[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number
  total: number
}

// ─── Helpers ───────────────────────────────────────────────────────────────

function authHeaders(): Record<string, string> {
  const token = getToken()
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed with status ${res.status}`
    try {
      const errorJson = await res.json()
      message = errorJson.message || message
    } catch {}
    throw new Error(message)
  }
  const json = await res.json()
  return json.data as T
}

// ─── Properties API ────────────────────────────────────────────────────────

/** GET /api/v1/properties — owner's own properties */
export async function fetchOwnerProperties(
  page = 1,
): Promise<PaginatedResponse<Property>> {
  const res = await fetch(`${API_BASE}/api/v1/properties?page=${page}`, {
    headers: authHeaders(),
  })
  return handleResponse<PaginatedResponse<Property>>(res)
}

/** GET /api/v1/properties/:id */
export async function fetchPropertyById(id: number): Promise<Property> {
  const res = await fetch(`${API_BASE}/api/v1/properties/${id}`, {
    headers: authHeaders(),
  })
  return handleResponse<Property>(res)
}

export interface CreatePropertyPayload {
  name: string
  address: string
  province: string
  city: string
  district: string
  postal_code: string
  type: string
  latitude?: number
  longitude?: number
  description: string
  show_in_marketplace: boolean
  thumbnail_url?: string
  short_description?: string
}

/** POST /api/v1/properties */
export async function createProperty(
  data: CreatePropertyPayload,
): Promise<Property> {
  const res = await fetch(`${API_BASE}/api/v1/properties`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse<Property>(res)
}

/** PUT /api/v1/properties/:id */
export async function updateProperty(
  id: number,
  data: Partial<CreatePropertyPayload>,
): Promise<Property> {
  const res = await fetch(`${API_BASE}/api/v1/properties/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse<Property>(res)
}

/** DELETE /api/v1/properties/:id */
export async function deleteProperty(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/properties/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!res.ok) {
    let message = `Request failed with status ${res.status}`
    try {
      const errorJson = await res.json()
      message = errorJson.message || message
    } catch {}
    throw new Error(message)
  }
}

// ─── Rooms API ─────────────────────────────────────────────────────────────

/** GET /api/v1/properties/:propertyId/rooms */
export async function fetchPropertyRooms(
  propertyId: number,
): Promise<PaginatedResponse<Room>> {
  const res = await fetch(
    `${API_BASE}/api/v1/properties/${propertyId}/rooms`,
    { headers: authHeaders() },
  )
  return handleResponse<PaginatedResponse<Room>>(res)
}

export interface CreateRoomPayload {
  room_number: string
  floor: number
  type: 'standard' | 'medium' | 'premium'
  size_sqm: number
  capacity: number
  monthly_price: number
  electricity_price: number
  water_price: string
  internet_price: number
  other_price: number
  deposit_amount: number
  status: 'available' | 'occupied' | 'maintenance' | 'booked'
  is_active: boolean
  is_show_public: boolean
}

/** POST /api/v1/properties/:propertyId/rooms */
export async function createRoom(
  propertyId: number,
  data: CreateRoomPayload,
): Promise<Room> {
  const res = await fetch(
    `${API_BASE}/api/v1/properties/${propertyId}/rooms`,
    {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data),
    },
  )
  return handleResponse<Room>(res)
}

/** PUT /api/v1/properties/:propertyId/rooms/:roomId */
export async function updateRoom(
  propertyId: number,
  roomId: number,
  data: Partial<CreateRoomPayload>,
): Promise<Room> {
  const res = await fetch(
    `${API_BASE}/api/v1/properties/${propertyId}/rooms/${roomId}`,
    {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    },
  )
  return handleResponse<Room>(res)
}

/** DELETE /api/v1/properties/:propertyId/rooms/:roomId */
export async function deleteRoom(
  propertyId: number,
  roomId: number,
): Promise<void> {
  const res = await fetch(
    `${API_BASE}/api/v1/properties/${propertyId}/rooms/${roomId}`,
    { method: 'DELETE', headers: authHeaders() },
  )
  if (!res.ok) {
    let message = `Request failed with status ${res.status}`
    try {
      const errorJson = await res.json()
      message = errorJson.message || message
    } catch {}
    throw new Error(message)
  }
}
