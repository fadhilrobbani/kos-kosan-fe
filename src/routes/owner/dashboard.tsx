import { createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Building2,
  Plus,
  LogOut,
  BedDouble,
  Star,
  Eye,
  MapPin,
  MoreVertical,
  Pencil,
  Trash2,
  Settings,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '../../components/ui/button'
import {
  Card,
  CardContent,
} from '../../components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu'
import { Skeleton } from '../../components/ui/skeleton'
import { Separator } from '../../components/ui/separator'
import { Avatar, AvatarFallback } from '../../components/ui/avatar'
import { logout, getToken } from '#/lib/auth-api'
import { useAuth } from '#/hooks/use-auth'
import { useOwnerProperties } from '#/hooks/use-properties'
import { PropertyTypeBadge } from '#/components/property-type-badge'
import {
  PropertyDialog,
  DeletePropertyAlert,
} from '#/components/property-dialogs'
import { RoomManagementSheet } from '#/components/room-management-sheet'
import type { Property } from '#/lib/properties-api'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/owner/dashboard')({
  beforeLoad: () => {
    if (typeof window !== 'undefined') {
      const token = getToken()
      if (!token) {
        throw redirect({ to: '/login' })
      }
    }
  },
  component: OwnerDashboardPage,
})

// ─── Helpers ──────────────────────────────────────────────────────────────

function formatCurrency(value: string | null) {
  if (!value) return '–'
  const num = parseFloat(value)
  if (isNaN(num)) return value
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

// ─── Stat Card ─────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  description?: string
  trend?: string
  colorClass?: string
}

function StatCard({
  label,
  value,
  icon,
  description,
  trend,
  colorClass = 'text-primary',
}: StatCardProps) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
              {label}
            </p>
            <p className="text-2xl font-bold">{value}</p>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
            {trend && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium mt-1">
                <TrendingUp className="size-3" />
                {trend}
              </span>
            )}
          </div>
          <div
            className={cn(
              'size-10 rounded-2xl flex items-center justify-center bg-primary/10',
              colorClass,
            )}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Property Card ──────────────────────────────────────────────────────────

interface PropertyCardProps {
  property: Property
  onEdit: () => void
  onDelete: () => void
  onManageRooms: () => void
}

function PropertyCard({
  property,
  onEdit,
  onDelete,
  onManageRooms,
}: PropertyCardProps) {
  const availableRooms =
    property.rooms?.filter((r) => r.status === 'available').length ?? 0
  const totalRooms = property.total_rooms

  return (
    <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-200 group">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-muted">
        {property.thumbnail_url ? (
          <img
            src={property.thumbnail_url}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Building2 className="size-12 text-muted-foreground/30" />
          </div>
        )}

        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <PropertyTypeBadge type={property.type} />
          {property.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-100 text-amber-700">
              <Star className="size-3 fill-current" />
              Featured
            </span>
          )}
        </div>

        {/* Status pill */}
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
              property.is_active
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-500',
            )}
          >
            {property.is_active ? (
              <>
                <CheckCircle2 className="size-3" />
                Aktif
              </>
            ) : (
              'Nonaktif'
            )}
          </span>
        </div>

        {/* Dropdown menu */}
        <div className="absolute bottom-3 right-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="size-8 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onManageRooms}>
                <Settings className="size-4 mr-2" />
                Kelola Kamar
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="size-4 mr-2" />
                Edit Properti
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={onDelete}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="size-4 mr-2" />
                Hapus
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex flex-col gap-2">
          {/* Name */}
          <h3 className="font-semibold text-base leading-tight line-clamp-1">
            {property.name}
          </h3>

          {/* Location */}
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">
              {property.district}, {property.city}
            </span>
          </p>

          <Separator />

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-sm font-bold">{totalRooms}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-600">
                {availableRooms}
              </p>
              <p className="text-xs text-muted-foreground">Tersedia</p>
            </div>
            <div>
              <p className="text-sm font-bold">
                {property.rating ? parseFloat(property.rating).toFixed(1) : '–'}
              </p>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
          </div>

          {/* Price range */}
          {property.min_monthly_price && (
            <div className="rounded-lg bg-primary/5 px-3 py-2 text-center">
              <p className="text-xs text-muted-foreground">Harga mulai dari</p>
              <p className="text-sm font-semibold text-primary">
                {formatCurrency(property.min_monthly_price)}/bln
              </p>
            </div>
          )}

          {/* Views & actions */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Eye className="size-3" />
              {property.view_count} views
            </span>
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-xs px-3"
              onClick={onManageRooms}
            >
              <BedDouble className="size-3 mr-1.5" />
              Kamar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Empty State ─────────────────────────────────────────────────────────────

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="size-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6">
        <Building2 className="size-10 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">Belum ada properti</h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        Mulai kelola kos-kosan Anda dengan menambahkan properti pertama
      </p>
      <Button onClick={onAdd} className="gap-2">
        <Plus className="size-4" />
        Tambah Properti
      </Button>
    </div>
  )
}

// ─── Dashboard Page ──────────────────────────────────────────────────────────

function OwnerDashboardPage() {

  const { auth } = useAuth()
  const user = auth.user

  const [page] = useState(1)
  const { data, isLoading } = useOwnerProperties(page)

  // Dialog / sheet state
  const [propertyDialogOpen, setPropertyDialogOpen] = useState(false)
  const [editProperty, setEditProperty] = useState<Property | null>(null)
  const [deleteProperty, setDeleteProperty] = useState<Property | null>(null)
  const [roomSheetOpen, setRoomSheetOpen] = useState(false)
  const [activeProperty, setActiveProperty] = useState<Property | null>(null)

  const properties = data?.data ?? []
  const totalRooms = properties.reduce((acc, p) => acc + p.total_rooms, 0)
  const availableRooms = properties.reduce(
    (acc, p) => acc + (p.rooms?.filter((r) => r.status === 'available').length ?? 0),
    0,
  )
  const totalViews = properties.reduce((acc, p) => acc + p.view_count, 0)

  function handleEditProperty(p: Property) {
    setEditProperty(p)
    setPropertyDialogOpen(true)
  }

  function handleDeleteProperty(p: Property) {
    setDeleteProperty(p)
  }

  function handleManageRooms(p: Property) {
    setActiveProperty(p)
    setRoomSheetOpen(true)
  }

  async function handleLogout() {
    await logout()
    window.location.href = '/login'
  }

  return (
    <div className="min-h-[calc(100vh-120px)] bg-background">
      {/* ── Hero header ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-primary-foreground">
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 size-64 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-white/5 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="size-14 ring-2 ring-primary-foreground/30">
              <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground font-bold text-lg">
                {user?.name ? getInitials(user.name) : 'O'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-primary-foreground/70 text-sm">
                Selamat datang kembali 👋
              </p>
              <h1 className="text-2xl font-bold">{user?.name ?? 'Owner'}</h1>
              {user?.email && (
                <p className="text-primary-foreground/60 text-sm">
                  {user.email}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => {
                setEditProperty(null)
                setPropertyDialogOpen(true)
              }}
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-sm"
            >
              <Plus className="size-4" />
              Tambah Properti
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-8">
        {/* ── Stats ─────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard
            label="Total Properti"
            value={isLoading ? '–' : properties.length}
            icon={<Building2 className="size-5" />}
            description="Semua properti Anda"
          />
          <StatCard
            label="Total Kamar"
            value={isLoading ? '–' : totalRooms}
            icon={<BedDouble className="size-5" />}
            description="Dari semua properti"
            colorClass="text-blue-600"
          />
          <StatCard
            label="Kamar Tersedia"
            value={isLoading ? '–' : availableRooms}
            icon={<CheckCircle2 className="size-5" />}
            description="Siap disewakan"
            colorClass="text-emerald-600"
          />
          <StatCard
            label="Total Views"
            value={isLoading ? '–' : totalViews.toLocaleString('id-ID')}
            icon={<Eye className="size-5" />}
            description="Dilihat calon penyewa"
            colorClass="text-violet-600"
          />
        </div>

        {/* ── Property grid ──────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold">Properti Saya</h2>
              <p className="text-sm text-muted-foreground">
                {isLoading
                  ? 'Memuat...'
                  : `${properties.length} properti terdaftar`}
              </p>
            </div>
            {properties.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => {
                  setEditProperty(null)
                  setPropertyDialogOpen(true)
                }}
              >
                <Plus className="size-4" />
                Tambah
              </Button>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-0 shadow-sm">
                  <Skeleton className="h-44 w-full rounded-none" />
                  <CardContent className="p-4 flex flex-col gap-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-16 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : properties.length === 0 ? (
            <EmptyState
              onAdd={() => {
                setEditProperty(null)
                setPropertyDialogOpen(true)
              }}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onEdit={() => handleEditProperty(property)}
                  onDelete={() => handleDeleteProperty(property)}
                  onManageRooms={() => handleManageRooms(property)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Dialogs & Sheet ──────────────────────────────────────────────── */}
      {propertyDialogOpen && (
        <PropertyDialog
          key={editProperty?.id ?? 'new'}
          open={propertyDialogOpen}
          onOpenChange={(v) => {
            setPropertyDialogOpen(v)
            if (!v) setEditProperty(null)
          }}
          property={editProperty}
        />
      )}

      <DeletePropertyAlert
        open={!!deleteProperty}
        onOpenChange={(v) => !v && setDeleteProperty(null)}
        property={deleteProperty}
      />

      <RoomManagementSheet
        open={roomSheetOpen}
        onOpenChange={setRoomSheetOpen}
        property={activeProperty}
      />
    </div>
  )
}