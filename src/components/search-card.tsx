import { Search, MapPin } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

export function SearchCard() {
  return (
    <div className="bg-card border rounded-2xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row items-end gap-6 -mt-12 relative z-20">
      {/* Location Input */}
      <div className="flex-grow w-full flex flex-col gap-2">
        <label className="text-sm font-semibold text-muted-foreground">Lokasi</label>
        <div className="relative flex items-center">
          <MapPin className="absolute left-4 text-muted-foreground size-4" />
          <Input
            placeholder="Pilih area atau kampus..."
            className="pl-11"
          />
        </div>
      </div>

      {/* Price Range Select */}
      <div className="flex-grow w-full flex flex-col gap-2">
        <label className="text-sm font-semibold text-muted-foreground">Rentang Harga</label>
        <Select defaultValue="all">
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Semua Harga" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Harga</SelectItem>
            <SelectItem value="under1m">&lt; Rp 1.000.000</SelectItem>
            <SelectItem value="1m-2m">Rp 1.000.000 - Rp 2.000.000</SelectItem>
            <SelectItem value="over2m">&gt; Rp 2.000.000</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Search Button */}
      <Button className="w-full md:w-auto px-8 gap-2 h-[42px]">
        <Search size={20} />
        Cari
      </Button>
    </div>
  )
}