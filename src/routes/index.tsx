import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { PropertyCard } from '../components/property-card'
import { SearchCard } from '../components/search-card'
import { Button } from '../components/ui/button'

export const Route = createFileRoute('/')({
  component: App,
})

// Mock data for property listings
const mockProperties = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    imageAlt: 'Modern kos room with comfortable bed and study desk',
    title: 'Kos Eksklusif Mawar',
    location: 'Muara Bangka Hulu, Bengkulu',
    price: 1500000,
    amenities: { wifi: true, ac: true, bathroom: true },
    roomsLeft: 2,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop',
    imageAlt: 'Cozy kos room with warm lighting and storage',
    title: 'Kos Putra Melati Indah',
    location: 'Gading Cempaka, Bengkulu',
    price: 800000,
    amenities: { wifi: true, bathroom: true },
    roomsLeft: undefined,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    imageAlt: 'Bright airy kos room with large window',
    title: 'Griya Asri Syariah',
    location: 'Teluk Segara, Bengkulu',
    price: 1200000,
    amenities: { wifi: true, ac: true },
    roomsLeft: 1,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400&h=300&fit=crop',
    imageAlt: 'Premium kos room with modern furniture',
    title: 'Kost Premium Rafflesia',
    location: 'Ratu Agung, Bengkulu',
    price: 2000000,
    amenities: { wifi: true, ac: true, bathroom: true, kitchen: true },
    roomsLeft: undefined,
  },
]

function App() {
  return (
    <main className="flex flex-col flex-grow">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex flex-col justify-center items-center px-6 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&h=600&fit=crop)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6 flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md">
            Cari Kos Nyaman di Bengkulu
          </h1>
          <p className="text-lg md:text-xl text-white/90 drop-shadow-sm">
            Temukan hunian ideal yang sesuai dengan gaya hidup dan budget Anda.
          </p>
        </div>
      </section>

      {/* Floating Search Card */}
      <div className="page-wrap px-6">
        <SearchCard />
      </div>

      {/* Property Grid Section */}
      <section className="page-wrap px-6 py-16 flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Rekomendasi Terbaru</h2>
            <p className="text-muted-foreground">
              Pilihan kos terbaik untuk kenyamanan Anda.
            </p>
          </div>
          <Link
            to="/"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Lihat Semua
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {mockProperties.map((property, index) => (
            <div
              key={property.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="w-full flex justify-center md:hidden">
          <Button variant="outline" className="border-primary text-primary hover:bg-accent px-8 py-6">
            Lihat Semua Kos
          </Button>
        </div>
      </section>
    </main>
  )
}