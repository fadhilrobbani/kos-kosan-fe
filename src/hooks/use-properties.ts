import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchOwnerProperties,
  fetchPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  fetchPropertyRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  type CreatePropertyPayload,
  type CreateRoomPayload,
} from '#/lib/properties-api'

// ─── Query Keys ────────────────────────────────────────────────────────────

export const propertyKeys = {
  all: ['properties'] as const,
  lists: () => [...propertyKeys.all, 'list'] as const,
  list: (page: number) => [...propertyKeys.lists(), { page }] as const,
  detail: (id: number) => [...propertyKeys.all, 'detail', id] as const,
  rooms: (propertyId: number) =>
    [...propertyKeys.detail(propertyId), 'rooms'] as const,
}

// ─── Properties Hooks ──────────────────────────────────────────────────────

export function useOwnerProperties(page = 1) {
  return useQuery({
    queryKey: propertyKeys.list(page),
    queryFn: () => fetchOwnerProperties(page),
  })
}

export function useProperty(id: number) {
  return useQuery({
    queryKey: propertyKeys.detail(id),
    queryFn: () => fetchPropertyById(id),
    enabled: !!id,
  })
}

export function useCreateProperty() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreatePropertyPayload) => createProperty(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.lists() })
    },
  })
}

export function useUpdateProperty(id: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<CreatePropertyPayload>) =>
      updateProperty(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.lists() })
      qc.invalidateQueries({ queryKey: propertyKeys.detail(id) })
    },
  })
}

export function useDeleteProperty() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteProperty(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.lists() })
    },
  })
}

// ─── Rooms Hooks ───────────────────────────────────────────────────────────

export function usePropertyRooms(propertyId: number) {
  return useQuery({
    queryKey: propertyKeys.rooms(propertyId),
    queryFn: () => fetchPropertyRooms(propertyId),
    enabled: !!propertyId,
  })
}

export function useCreateRoom(propertyId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateRoomPayload) => createRoom(propertyId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.rooms(propertyId) })
      qc.invalidateQueries({ queryKey: propertyKeys.detail(propertyId) })
    },
  })
}

export function useUpdateRoom(propertyId: number, roomId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<CreateRoomPayload>) =>
      updateRoom(propertyId, roomId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.rooms(propertyId) })
    },
  })
}

export function useDeleteRoom(propertyId: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (roomId: number) => deleteRoom(propertyId, roomId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: propertyKeys.rooms(propertyId) })
      qc.invalidateQueries({ queryKey: propertyKeys.detail(propertyId) })
    },
  })
}
