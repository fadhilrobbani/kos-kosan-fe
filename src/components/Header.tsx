import { Link } from '@tanstack/react-router'
import { LogOut, User } from 'lucide-react'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '#/hooks/use-auth'
import { clearAuth } from '#/lib/auth-api'

export default function Header() {

  const { auth, setAuth } = useAuth()
  const user = auth.user
  const isLoggedIn = !!user

  function handleLogout() {
    clearAuth()
    setAuth({ user: null, token: null })
    window.location.href = '/'
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-surface shadow-sm transition-all duration-200">
      <div className="page-wrap flex justify-between items-center py-6 px-6">
        {/* Logo */}
        <div className="flex items-center gap-10">
          <Link
            to="/"
            className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity"
          >
            Kos Kosan
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="nav-link is-active text-sm font-semibold"
              activeProps={{ className: 'nav-link is-active' }}
            >
              Cari Kos
            </Link>
            <a href="#" className="nav-link text-sm font-semibold">
              Pusat Bantuan
            </a>
            <a href="#" className="nav-link text-sm font-semibold">
              Tentang Kami
            </a>
          </nav>
        </div>

        {/* Auth Buttons / Profile */}
        <div className="flex items-center gap-4">
          <ThemeToggle />

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 px-2">
                  <Avatar className="size-8">
                    <AvatarImage src={user?.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden lg:inline text-foreground font-medium">
                    {user?.name?.split(' ')[0]}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/owner/dashboard" className="flex items-center gap-2 cursor-pointer">
                    <User className="size-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                  <LogOut className="size-4 mr-2" />
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="px-8">
                  Daftar
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}