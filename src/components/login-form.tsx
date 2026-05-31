'use client'

import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { useNavigate } from '@tanstack/react-router'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react'
import { login } from '#/lib/auth-api'
import { useAuth } from '#/hooks/use-auth'
import { useAppForm } from '#/hooks/demo.form'

const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi').min(6, 'Password minimal 6 karakter'),
})

export function LoginForm() {
  const navigate = useNavigate()
  const { setAuth } = useAuth()

  const mutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: (result) => {
      if (result.data) {
        setAuth({ token: result.data.token, user: result.data.user }, result.data.expires_in)
        navigate({ to: '/owner/dashboard' })
      }
    },
  })

  const form = useAppForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onBlur: loginSchema,
      onSubmit: loginSchema,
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
      className="flex flex-col gap-6"
    >
      <form.AppField name="email">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-sm font-semibold text-foreground">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            {field.state.meta.errors.length > 0 && (
              <div className="text-destructive text-sm">
                {typeof field.state.meta.errors[0] === 'string'
                  ? field.state.meta.errors[0]
                  : (field.state.meta.errors[0] as { message?: string }).message}
              </div>
            )}
          </div>
        )}
      </form.AppField>

      <form.AppField name="password">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="text-sm font-semibold text-foreground">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Masukkan password"
                className="pl-11 py-3"
                value={field.state.value}
                onBlur={() => field.handleBlur()}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
            {field.state.meta.errors.length > 0 && (
              <div className="text-destructive text-sm">
                {typeof field.state.meta.errors[0] === 'string'
                  ? field.state.meta.errors[0]
                  : (field.state.meta.errors[0] as { message?: string }).message}
              </div>
            )}
          </div>
        )}
      </form.AppField>

      <div className="flex justify-end">
        <a
          href="#"
          className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          Lupa Password?
        </a>
      </div>

      <form.AppForm>
        <form.SubscribeButton
          label={
            <span className="flex items-center gap-2">
              {mutation.isPending ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Masuk...
                </>
              ) : mutation.isError ? (
                <>
                  <span className="text-destructive">Coba Lagi</span>
                  <ArrowRight size={18} />
                </>
              ) : (
                <>
                  Masuk
                  <ArrowRight size={18} />
                </>
              )}
            </span>
          }
        />
      </form.AppForm>

      {mutation.isError && (
        <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
          {mutation.error?.message || 'Login gagal. Silakan coba lagi.'}
        </div>
      )}
    </form>
  )
}