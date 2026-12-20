export interface Activity {
  id: string
  title: string
  description: string
  date?: string
  location?: string
  image?: string
  source?: string
  verified: boolean
}

// Tambahkan kegiatan yang sudah terdokumentasi, lalu set verified: true.
export const activities: Activity[] = [
  {
    id: 'slot-1',
    title: 'Kegiatan pertama',
    description: 'Judul, tanggal, lokasi, dan dokumentasi akan ditambahkan setelah diverifikasi.',
    verified: false,
  },
  {
    id: 'slot-2',
    title: 'Kegiatan kedua',
    description: 'Judul, tanggal, lokasi, dan dokumentasi akan ditambahkan setelah diverifikasi.',
    verified: false,
  },
  {
    id: 'slot-3',
    title: 'Kegiatan ketiga',
    description: 'Judul, tanggal, lokasi, dan dokumentasi akan ditambahkan setelah diverifikasi.',
    verified: false,
  },
]
