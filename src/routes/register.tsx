import { createFileRoute } from '@tanstack/react-router'
import { RegisterForm } from '../components/register-form'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side: Image (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-muted overflow-hidden">
        <img
          alt="Modern Co-Living Shared Area"
          src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=1200&fit=crop"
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

      {/* Right Side: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 overflow-y-auto max-h-screen">
        <div className="w-full max-w-md my-auto">
          {/* Mobile Logo (Hidden on desktop) */}
          <div className="flex lg:hidden items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">K</span>
            </div>
            <span className="text-3xl font-bold text-primary">Kos Kosan</span>
          </div>

          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Daftar Akun Baru
            </h1>
            <p className="text-muted-foreground">
              Mulai kelola kos-kosan Anda atau cari tempat tinggal impian.
            </p>
          </div>

          {/* Register Form */}
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
