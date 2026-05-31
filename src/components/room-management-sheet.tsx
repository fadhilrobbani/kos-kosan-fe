'use client'

import { useState } from 'react'
import { z } from 'zod'
import { useAppForm } from '#/hooks/demo.form'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from './ui/sheet'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Badge } from './ui/badge'
import { Skeleton } from './ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { Switch } from './ui/switch'
import { cn } from '#/lib/utils'
import type { Property, Room, CreateRoomPayload } from '#/lib/properties-api'
import {
  usePropertyRooms,
  useCreateRoom,
  useUpdateRoom,
  useDeleteRoom,
} from '#/hooks/use-properties'
import { toast } from 'sonner'
import {
  Plus,
  Pencil,
  Trash2,
  BedDouble,
  DollarSign,
  Users,
} from 'lucide-react'

// ─── Room status badge ──────────────────────────────────────────────────────

const STATUS_CONFIG = {
  available: {
    label: 'Tersedia',
    className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  },
  occupied: {
    label: 'Terisi',
    className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  },
  maintenance: {
    label: 'Maintenance',
    className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  },
  booked: {
    label: 'Dipesan',
    className: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  },
} as const

function RoomStatusBadge({ status }: { status: Room['status'] }) {
  const { label, className } = STATUS_CONFIG[status]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        className,
      )}
    >
      {label}
    </span>
  )
}

function formatCurrency(value: string) {
  const num = parseFloat(value)
  if (isNaN(num)) return value
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num)
}

// ─── Zod schema ─────────────────────────────────────────────────────────────

const roomSchema = z.object({
  room_number: z.string().min(1, 'Nomor kamar wajib diisi'),
  floor: z.number().int().min(1, 'Lantai minimal 1'),
  type: z.enum(['standard', 'medium', 'premium'] as const),
  size_sqm: z.number().min(1, 'Luas minimal 1 m²'),
  capacity: z.number().int().min(1, 'Kapasitas minimal 1 orang'),
  monthly_price: z.number().min(0, 'Harga bulanan tidak boleh negatif'),
  electricity_price: z.number().min(0, 'Biaya listrik tidak boleh negatif'),
  water_price: z.string().min(1, 'Biaya air wajib diisi'),
  internet_price: z.number().min(0, 'Biaya internet tidak boleh negatif'),
  other_price: z.number().min(0, 'Biaya lainnya tidak boleh negatif'),
  deposit_amount: z.number().min(0, 'Deposit tidak boleh negatif'),
  status: z.enum(['available', 'occupied', 'maintenance', 'booked'] as const),
  is_active: z.boolean(),
  is_show_public: z.boolean(),
})

// ─── Error display helper ─────────────────────────────────────────────────

function FieldError({
  errors,
}: {
  errors: Array<any>
}) {
  if (!errors || !errors.length) return null
  const firstError = errors[0]
  if (!firstError) return null
  const msg =
    typeof firstError === 'string'
      ? firstError
      : typeof firstError === 'object' && 'message' in firstError
        ? (firstError as { message: string }).message
        : String(firstError)
  return <p className="text-xs text-destructive mt-1">{msg}</p>
}

// ─── Room form dialog ───────────────────────────────────────────────────────

interface RoomDialogProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  property: Property
  room?: Room | null
}

function RoomDialog({ open, onOpenChange, property, room }: RoomDialogProps) {
  const isEdit = !!room
  const createMutation = useCreateRoom(property.id)
  const updateMutation = useUpdateRoom(property.id, room?.id ?? 0)

  const form = useAppForm({
    defaultValues: {
      room_number: room?.room_number ?? '',
      floor: room?.floor ?? 1,
      type: (room?.type ?? 'standard') as Room['type'],
      size_sqm: room ? parseFloat(room.size_sqm) : 12,
      capacity: room?.capacity ?? 1,
      monthly_price: room ? parseFloat(room.monthly_price) : 1000000,
      electricity_price: room ? parseFloat(room.electricity_price) : 150000,
      water_price: room?.water_price ?? 'included',
      internet_price: room ? parseFloat(room.internet_price) : 100000,
      other_price: room ? parseFloat(room.other_price) : 0,
      deposit_amount: room ? parseFloat(room.deposit_amount) : 2000000,
      status: (room?.status ?? 'available') as Room['status'],
      is_active: room?.is_active ?? true,
      is_show_public: room?.is_show_public ?? true,
    },
    validators: {
      onBlur: roomSchema,
      onSubmit: roomSchema,
    },
    onSubmit: async ({ value }) => {
      const payload: CreateRoomPayload = {
        ...value,
        floor: Number(value.floor),
        size_sqm: Number(value.size_sqm),
        capacity: Number(value.capacity),
        monthly_price: Number(value.monthly_price),
        electricity_price: Number(value.electricity_price),
        internet_price: Number(value.internet_price),
        other_price: Number(value.other_price),
        deposit_amount: Number(value.deposit_amount),
      }

      try {
        if (isEdit) {
          await updateMutation.mutateAsync(payload)
          toast.success('Kamar berhasil diperbarui')
        } else {
          await createMutation.mutateAsync(payload)
          toast.success('Kamar berhasil ditambahkan')
        }
        onOpenChange(false)
      } catch (err: unknown) {
        toast.error(err instanceof Error ? err.message : 'Terjadi kesalahan')
      }
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto px-4 sm:px-6 py-6">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Edit Kamar' : 'Tambah Kamar Baru'}
          </DialogTitle>
          <DialogDescription>
            {property.name} – isi detail kamar
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="flex flex-col gap-4"
        >
          {/* Basic info */}
          <div className="grid grid-cols-3 gap-3">
            <form.AppField name="room_number">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="room-number">No. Kamar *</Label>
                  <Input
                    id="room-number"
                    placeholder="101"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="floor">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="room-floor">Lantai</Label>
                  <Input
                    id="room-floor"
                    type="number"
                    min={1}
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="type">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label>Tipe</Label>
                  <Select
                    value={field.state.value}
                    onValueChange={(v) => field.handleChange(v as Room['type'])}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </form.AppField>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <form.AppField name="size_sqm">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="room-size">Luas (m²)</Label>
                  <Input
                    id="room-size"
                    type="number"
                    step="0.5"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="capacity">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="room-cap">Kapasitas</Label>
                  <Input
                    id="room-cap"
                    type="number"
                    min={1}
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>
          </div>

          {/* Status */}
          <form.AppField name="status">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label>Status</Label>
                <Select
                  value={field.state.value}
                  onValueChange={(v) => field.handleChange(v as Room['status'])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Tersedia</SelectItem>
                    <SelectItem value="occupied">Terisi</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="booked">Dipesan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </form.AppField>

          {/* Pricing */}
          <div className="rounded-xl border p-4 flex flex-col gap-3">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Harga
            </p>
            <div className="grid grid-cols-2 gap-3">
              <form.AppField name="monthly_price">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="monthly">Sewa / Bulan (Rp)</Label>
                    <Input
                      id="monthly"
                      type="number"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>

              <form.AppField name="deposit_amount">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="deposit">Deposit (Rp)</Label>
                    <Input
                      id="deposit"
                      type="number"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>

              <form.AppField name="electricity_price">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="electricity">Listrik (Rp)</Label>
                    <Input
                      id="electricity"
                      type="number"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>

              <form.AppField name="water_price">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="water">Air</Label>
                    <Input
                      id="water"
                      placeholder="included / 50000"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>

              <form.AppField name="internet_price">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="internet">Internet (Rp)</Label>
                    <Input
                      id="internet"
                      type="number"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>

              <form.AppField name="other_price">
                {(field) => (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="other">Lainnya (Rp)</Label>
                    <Input
                      id="other"
                      type="number"
                      value={field.state.value}
                      onBlur={() => field.handleBlur()}
                      onChange={(e) => field.handleChange(Number(e.target.value))}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </div>
                )}
              </form.AppField>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-2">
            <form.AppField name="is_active">
              {(field) => (
                <div className="flex items-center justify-between rounded-lg border px-4 py-3">
                  <Label htmlFor="room-active" className="cursor-pointer">Kamar Aktif</Label>
                  <Switch
                    id="room-active"
                    checked={field.state.value}
                    onCheckedChange={(v) => field.handleChange(v)}
                  />
                </div>
              )}
            </form.AppField>
            <form.AppField name="is_show_public">
              {(field) => (
                <div className="flex items-center justify-between rounded-lg border px-4 py-3">
                  <Label htmlFor="room-public" className="cursor-pointer">Tampil di Publik</Label>
                  <Switch
                    id="room-public"
                    checked={field.state.value}
                    onCheckedChange={(v) => field.handleChange(v)}
                  />
                </div>
              )}
            </form.AppField>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <form.AppForm>
              <form.SubscribeButton
                label={isPending ? 'Menyimpan...' : isEdit ? 'Simpan' : 'Tambah Kamar'}
              />
            </form.AppForm>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


// ─── Main Room Management Sheet ─────────────────────────────────────────────

interface RoomManagementSheetProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  property: Property | null
}

export function RoomManagementSheet({
  open,
  onOpenChange,
  property,
}: RoomManagementSheetProps) {
  const [roomDialogOpen, setRoomDialogOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [deleteRoom, setDeleteRoom] = useState<Room | null>(null)

  const { data, isLoading } = usePropertyRooms(property?.id ?? 0)
  const deleteMutation = useDeleteRoom(property?.id ?? 0)

  const rooms = data?.data ?? []

  function handleEditRoom(room: Room) {
    setSelectedRoom(room)
    setRoomDialogOpen(true)
  }

  function handleAddRoom() {
    setSelectedRoom(null)
    setRoomDialogOpen(true)
  }

  async function handleDeleteRoom(room: Room) {
    try {
      await deleteMutation.mutateAsync(room.id)
      toast.success(`Kamar ${room.room_number} berhasil dihapus`)
      setDeleteRoom(null)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal menghapus kamar')
    }
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full max-w-2xl overflow-y-auto px-6 sm:px-10 py-6">
          <SheetHeader className="px-0 pb-4 border-b">
            <SheetTitle className="text-xl">
              Manajemen Kamar
            </SheetTitle>
            <SheetDescription>
              {property?.name} – {property?.city}
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-4 py-4">
            {/* Summary stats */}
            {!isLoading && rooms.length > 0 && (
              <div className="grid grid-cols-4 gap-3">
                {(
                  [
                    ['available', 'Tersedia'],
                    ['occupied', 'Terisi'],
                    ['booked', 'Dipesan'],
                    ['maintenance', 'Maintenance'],
                  ] as const
                ).map(([status, label]) => (
                  <div
                    key={status}
                    className="rounded-xl border p-3 text-center"
                  >
                    <p className="text-2xl font-bold">
                      {rooms.filter((r) => r.status === status).length}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Add room button */}
            <Button
              onClick={handleAddRoom}
              className="w-full gap-2"
              disabled={!property}
            >
              <Plus className="size-4" />
              Tambah Kamar
            </Button>

            {/* Room list */}
            {isLoading ? (
              <div className="flex flex-col gap-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-24 w-full rounded-xl" />
                ))}
              </div>
            ) : rooms.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <BedDouble className="size-10 text-muted-foreground/50 mb-3" />
                <p className="text-sm font-medium">Belum ada kamar</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Tambahkan kamar pertama untuk properti ini
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className="rounded-xl border bg-card p-4 flex items-start justify-between gap-3 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm">
                          Kamar {room.room_number}
                        </span>
                        <Badge variant="outline" className="text-xs capitalize">
                          {room.type}
                        </Badge>
                        <RoomStatusBadge status={room.status} />
                      </div>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <DollarSign className="size-3" />
                          {formatCurrency(room.monthly_price)}/bln
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="size-3" />
                          {room.capacity} orang
                        </span>
                        <span>
                          Lantai {room.floor} · {parseFloat(room.size_sqm)} m²
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditRoom(room)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteRoom(room)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Room form dialog */}
      {property && roomDialogOpen && (
        <RoomDialog
          key={selectedRoom?.id ?? 'new'}
          open={roomDialogOpen}
          onOpenChange={setRoomDialogOpen}
          property={property}
          room={selectedRoom}
        />
      )}

      {/* Delete room confirmation */}
      <AlertDialog
        open={!!deleteRoom}
        onOpenChange={(v) => !v && setDeleteRoom(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Kamar?</AlertDialogTitle>
            <AlertDialogDescription>
              Kamar{' '}
              <strong>
                {deleteRoom?.room_number}
              </strong>{' '}
              akan dihapus permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteRoom && handleDeleteRoom(deleteRoom)}
            >
              {deleteMutation.isPending ? 'Menghapus...' : 'Hapus'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
