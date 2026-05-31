'use client'

import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { useNavigate, Link } from '@tanstack/react-router'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { User, Mail, Phone, Lock, ArrowRight, Loader2 } from 'lucide-react'
import { registerUser } from '#/lib/auth-api'
import { useAuth } from '#/hooks/use-auth'
import { useAppForm } from '#/hooks/demo.form'

const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, 'Nama lengkap wajib diisi')
      .max(100, 'Nama maksimal 100 karakter'),
    email: z
      .string()
      .min(1, 'Email wajib diisi')
      .email('Format email tidak valid'),
    phone: z.string(),
    password: z.string().min(8, 'Password minimal 8 karakter'),
    password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi'),
    role: z.enum(['owner', 'tenant'] as const),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'Konfirmasi password tidak cocok dengan password',
    path: ['password_confirmation'],
  })

type RegisterFormValues = z.infer<typeof registerSchema>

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

export function RegisterForm() {
  const navigate = useNavigate()
  const { setAuth } = useAuth()

  const mutation = useMutation({
    mutationFn: (values: RegisterFormValues) => registerUser(values),
    onSuccess: (result, variables) => {
      if (result.data) {
        setAuth(
          { token: result.data.token, user: result.data.user },
          result.data.expires_in,
        )

        // Route based on role
        if (variables.role === 'owner') {
          navigate({ to: '/owner/dashboard' })
        } else {
          navigate({ to: '/' })
        }
      }
    },
  })

  const form = useAppForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      password_confirmation: '',
      role: 'owner' as 'owner' | 'tenant',
    },
    validators: {
      onBlur: registerSchema,
      onSubmit: registerSchema,
    },
    onSubmit: ({ value }) => {
      mutation.mutate(value)
    },
  })

  return (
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
            <Label htmlFor="reg-name" className="text-sm font-semibold">
              Nama Lengkap
            </Label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="reg-name"
                placeholder="Andi Pratama"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      {/* Email */}
      <form.AppField name="email">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="reg-email" className="text-sm font-semibold">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="reg-email"
                type="email"
                placeholder="nama@email.com"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      {/* Phone */}
      <form.AppField name="phone">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="reg-phone" className="text-sm font-semibold">
              Nomor Telepon (Opsional)
            </Label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="reg-phone"
                placeholder="08123456789"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      {/* Role Selector */}
      <form.AppField name="role">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label className="text-sm font-semibold">Daftar Sebagai</Label>
            <Select
              value={field.state.value}
              onValueChange={(v) =>
                field.handleChange(v as 'owner' | 'tenant')
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pilih Peran" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="owner">Pemilik Kos (Owner)</SelectItem>
                <SelectItem value="tenant">Penyewa Kos (Tenant)</SelectItem>
              </SelectContent>
            </Select>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      {/* Password */}
      <form.AppField name="password">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="reg-password" className="text-sm font-semibold">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="reg-password"
                type="password"
                placeholder="Minimal 8 karakter"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      {/* Confirm Password */}
      <form.AppField name="password_confirmation">
        {(field) => (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="reg-confirm" className="text-sm font-semibold">
              Konfirmasi Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="reg-confirm"
                type="password"
                placeholder="Ulangi password"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.AppField>

      <form.AppForm>
        <form.SubscribeButton
          label={
            <span className="flex items-center gap-2 justify-center w-full">
              {mutation.isPending ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Mendaftar...
                </>
              ) : mutation.isError ? (
                <>
                  <span className="text-destructive">Coba Lagi</span>
                  <ArrowRight size={18} />
                </>
              ) : (
                <>
                  Daftar Akun Baru
                  <ArrowRight size={18} />
                </>
              )}
            </span>
          }
        />
      </form.AppForm>

      {mutation.isError && (
        <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
          {mutation.error?.message || 'Pendaftaran gagal. Silakan coba lagi.'}
        </div>
      )}

      {/* Footer Link */}
      <p className="text-center text-sm text-muted-foreground mt-4">
        Sudah punya akun?{' '}
        <Link
          to="/login"
          className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          Masuk di sini
        </Link>
      </p>
    </form>
  )
}
