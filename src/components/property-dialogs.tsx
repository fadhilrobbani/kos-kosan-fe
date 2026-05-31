'use client'

import { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog'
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
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { Switch } from './ui/switch'
import type { Property, CreatePropertyPayload } from '#/lib/properties-api'
import {
  useCreateProperty,
  useUpdateProperty,
  useDeleteProperty,
} from '#/hooks/use-properties'
import { useAppForm } from '#/hooks/demo.form'
import { toast } from 'sonner'

// ─── Zod schema ─────────────────────────────────────────────────────────────

const propertySchema = z.object({
  name: z.string().min(1, 'Nama properti wajib diisi'),
  address: z.string().min(1, 'Alamat wajib diisi'),
  province: z.string().min(1, 'Provinsi wajib diisi'),
  city: z.string().min(1, 'Kota wajib diisi'),
  district: z.string().min(1, 'Kecamatan wajib diisi'),
  postal_code: z.string(),
  type: z.enum(['kost_putra', 'kost_putri', 'kost_mixed', 'apartemen']),
  description: z.string(),
  show_in_marketplace: z.boolean(),
  thumbnail_url: z.string(),
  short_description: z.string(),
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

// ─── Create / Edit Property Dialog ─────────────────────────────────────────

interface PropertyDialogProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  property?: Property | null
}

export function PropertyDialog({
  open,
  onOpenChange,
  property,
}: PropertyDialogProps) {
  const isEdit = !!property
  const createMutation = useCreateProperty()
  const updateMutation = useUpdateProperty(property?.id ?? 0)

  const form = useAppForm({
    defaultValues: {
      name: property?.name ?? '',
      address: property?.address ?? '',
      province: property?.province ?? '',
      city: property?.city ?? '',
      district: property?.district ?? '',
      postal_code: property?.postal_code ?? '',
      type: (property?.type ?? 'kost_putra') as Property['type'],
      description: property?.description ?? '',
      show_in_marketplace: property?.show_in_marketplace ?? true,
      thumbnail_url: property?.thumbnail_url ?? '',
      short_description: property?.short_description ?? '',
    },
    validators: {
      onBlur: propertySchema,
      onSubmit: propertySchema,
    },
    onSubmit: async ({ value }) => {
      const payload: CreatePropertyPayload = {
        name: value.name,
        address: value.address,
        province: value.province,
        city: value.city,
        district: value.district,
        postal_code: value.postal_code ?? '',
        type: value.type,
        description: value.description ?? '',
        show_in_marketplace: value.show_in_marketplace,
        thumbnail_url: value.thumbnail_url || undefined,
        short_description: value.short_description || undefined,
      }
      try {
        if (isEdit) {
          await updateMutation.mutateAsync(payload)
          toast.success('Properti berhasil diperbarui')
        } else {
          await createMutation.mutateAsync(payload)
          toast.success('Properti berhasil ditambahkan')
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
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto px-4 sm:px-6 py-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {isEdit ? 'Edit Properti' : 'Tambah Properti Baru'}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Perbarui informasi properti kos-kosan Anda'
              : 'Isi informasi lengkap properti kos-kosan Anda'}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="flex flex-col gap-5"
        >
          {/* Name */}
          <form.AppField name="name">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="prop-name">Nama Properti *</Label>
                <Input
                  id="prop-name"
                  placeholder="Kos Mawar Indah"
                  value={field.state.value}
                  onBlur={() => field.handleBlur()}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.AppField>

          {/* Type */}
          <form.AppField name="type">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label>Tipe Properti *</Label>
                <Select
                  value={field.state.value}
                  onValueChange={(v) =>
                    field.handleChange(v as Property['type'])
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kost_putra">Kost Putra</SelectItem>
                    <SelectItem value="kost_putri">Kost Putri</SelectItem>
                    <SelectItem value="kost_mixed">Kost Campur</SelectItem>
                    <SelectItem value="apartemen">Apartemen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </form.AppField>

          {/* Address */}
          <form.AppField name="address">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="prop-address">Alamat Lengkap *</Label>
                <Input
                  id="prop-address"
                  placeholder="Jl. Mawar No. 5, RT 01/RW 02"
                  value={field.state.value}
                  onBlur={() => field.handleBlur()}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.AppField>

          {/* Province + City + District + Postal */}
          <div className="grid grid-cols-2 gap-4">
            <form.AppField name="province">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prop-province">Provinsi *</Label>
                  <Input
                    id="prop-province"
                    placeholder="Jawa Barat"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="city">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prop-city">Kota *</Label>
                  <Input
                    id="prop-city"
                    placeholder="Bandung"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="district">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prop-district">Kecamatan *</Label>
                  <Input
                    id="prop-district"
                    placeholder="Sukajadi"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.AppField>

            <form.AppField name="postal_code">
              {(field) => (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="prop-postal">Kode Pos</Label>
                  <Input
                    id="prop-postal"
                    placeholder="40162"
                    value={field.state.value}
                    onBlur={() => field.handleBlur()}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.AppField>
          </div>

          {/* Short description */}
          <form.AppField name="short_description">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="prop-short-desc">Tagline Singkat</Label>
                <Input
                  id="prop-short-desc"
                  placeholder="Kost nyaman dekat kampus, WiFi kencang"
                  value={field.state.value}
                  onBlur={() => field.handleBlur()}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </div>
            )}
          </form.AppField>

          {/* Description */}
          <form.AppField name="description">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="prop-desc">Deskripsi</Label>
                <Textarea
                  id="prop-desc"
                  rows={3}
                  placeholder="Jelaskan lebih detail tentang properti ini..."
                  value={field.state.value}
                  onBlur={() => field.handleBlur()}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </div>
            )}
          </form.AppField>

          {/* Thumbnail URL */}
          <form.AppField name="thumbnail_url">
            {(field) => (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="prop-thumb">URL Gambar Utama</Label>
                <Input
                  id="prop-thumb"
                  placeholder="https://..."
                  value={field.state.value}
                  onBlur={() => field.handleBlur()}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </div>
            )}
          </form.AppField>

          {/* Show in marketplace toggle */}
          <form.AppField name="show_in_marketplace">
            {(field) => (
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="text-sm font-medium">Tampil di Marketplace</p>
                  <p className="text-xs text-muted-foreground">
                    Properti akan muncul di pencarian publik
                  </p>
                </div>
                <Switch
                  checked={field.state.value}
                  onCheckedChange={(v) => field.handleChange(v)}
                />
              </div>
            )}
          </form.AppField>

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
                label={
                  isPending
                    ? isEdit
                      ? 'Menyimpan...'
                      : 'Menambahkan...'
                    : isEdit
                      ? 'Simpan Perubahan'
                      : 'Tambah Properti'
                }
              />
            </form.AppForm>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ─── Delete Property Alert ─────────────────────────────────────────────────

interface DeletePropertyAlertProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  property: Property | null
  onDeleted?: () => void
}

export function DeletePropertyAlert({
  open,
  onOpenChange,
  property,
  onDeleted,
}: DeletePropertyAlertProps) {
  const deleteMutation = useDeleteProperty()

  async function handleDelete() {
    if (!property) return
    try {
      await deleteMutation.mutateAsync(property.id)
      toast.success('Properti berhasil dihapus')
      onOpenChange(false)
      onDeleted?.()
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : 'Gagal menghapus properti',
      )
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Properti?</AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini akan menghapus properti{' '}
            <strong>{property?.name}</strong> beserta semua kamarnya secara
            permanen dan tidak dapat dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleteMutation.isPending ? 'Menghapus...' : 'Hapus'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
