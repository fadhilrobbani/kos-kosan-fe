import { Link } from '@tanstack/react-router'
import { Button } from './ui/button'
import ThemeToggle from './ThemeToggle'

export default function Header() {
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

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" size="sm" className="text-foreground hover:text-primary">
              Login
            </Button>
          </Link>
          <Link to="/login">
            <Button size="sm" className="px-8">
              Daftar
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}