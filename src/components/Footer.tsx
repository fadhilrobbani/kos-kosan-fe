export default function Footer() {
  return (
    <footer className="bg-muted w-full py-10 px-6 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-border mt-auto">
      {/* Branding */}
      <div className="text-xl font-bold text-foreground">
        Kos Kosan
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-wrap justify-center gap-8 text-sm">
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
          Tentang
        </a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
          Syarat & Ketentuan
        </a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
          Kebijakan Privasi
        </a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
          Kontak
        </a>
      </nav>

      {/* Copyright */}
      <div className="text-sm text-muted-foreground text-center md:text-right">
        © 2024 Kos Kosan. Solusi Manajemen Kos Modern.
      </div>
    </footer>
  )
}