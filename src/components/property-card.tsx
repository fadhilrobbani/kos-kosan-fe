import { Wifi, Snowflake, ShowerHead, UtensilsCrossed } from 'lucide-react'
import { Badge } from './ui/badge'
import { Card, CardContent } from './ui/card'

interface PropertyCardProps {
  image: string
  imageAlt: string
  title: string
  location: string
  price: number
  amenities: {
    wifi?: boolean
    ac?: boolean
    bathroom?: boolean
    kitchen?: boolean
  }
  roomsLeft?: number
}

const amenityIcons = {
  wifi: { icon: Wifi, label: 'WiFi' },
  ac: { icon: Snowflake, label: 'AC' },
  bathroom: { icon: ShowerHead, label: 'Kamar Mandi Dalam' },
  kitchen: { icon: UtensilsCrossed, label: 'Dapur' },
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
}

export function PropertyCard({
  image,
  imageAlt,
  title,
  location,
  price,
  amenities,
  roomsLeft,
}: PropertyCardProps) {
  return (
    <Card className="group cursor-pointer overflow-hidden border border-border hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {roomsLeft !== undefined && (
          <div className="absolute top-4 left-4">
            <Badge variant="destructive" className="shadow-md text-xs font-semibold">
              Sisa {roomsLeft} Kamar
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex flex-col gap-4 p-5">
        {/* Title & Location */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-foreground line-clamp-1">{title}</h3>
          <div className="flex items-center gap-2 text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-sm line-clamp-1">{location}</span>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-4 pt-4 border-t border-border text-muted-foreground">
          {Object.entries(amenities).map(([key, enabled]) => {
            if (!enabled) return null
            const { icon: Icon, label } = amenityIcons[key as keyof typeof amenityIcons]
            return (
              <div key={key} className="flex items-center gap-1" title={label}>
                <Icon size={18} />
              </div>
            )
          })}
        </div>

        {/* Price */}
        <div className="text-xl font-bold text-primary mt-2">
          {formatPrice(price)}
          <span className="text-sm font-normal text-muted-foreground">/bulan</span>
        </div>
      </CardContent>
    </Card>
  )
}