import { createFileRoute } from '@tanstack/react-router'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side: Image (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-muted overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Modern Co-Living Interior"
          src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=1200&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-transparent" />

        {/* Branding Overlay */}
        <div className="relative z-10 p-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">K</span>
          </div>
          <span className="text-3xl font-bold text-primary-foreground">Kos Kosan</span>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo (Hidden on desktop) */}
          <div className="flex lg:hidden items-center gap-3 mb-10 justify-center">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">K</span>
            </div>
            <span className="text-3xl font-bold text-primary">Kos Kosan</span>
          </div>

          {/* Header */}
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Selamat Datang Kembali
            </h1>
            <p className="text-muted-foreground">
              Silakan masuk ke akun Anda untuk melanjutkan.
            </p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-6">
            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  className="pl-11 py-3"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Masukkan password"
                  className="pl-11 py-3"
                />
              </div>
              <div className="flex justify-end mt-1">
                <a
                  href="#"
                  className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Lupa Password?
                </a>
              </div>
            </div>

            {/* Primary Button */}
            <Button type="submit" size="lg" className="mt-2 gap-2">
              Masuk
              <ArrowRight size={18} />
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">atau</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Google Login Button */}
          <Button variant="outline" size="lg" className="w-full gap-3">
            {/* Google Icon SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Masuk dengan Google
          </Button>

          {/* Footer Link */}
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Belum punya akun?{' '}
            <a
              href="#"
              className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Daftar di sini
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}