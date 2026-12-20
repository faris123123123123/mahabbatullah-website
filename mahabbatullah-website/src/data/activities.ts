export interface Activity {
  id: string
  /** Judul cadangan. Judul asli diambil dari YouTube saat halaman dibuka. */
  fallbackTitle: string
  /** ID video YouTube (bagian setelah youtu.be/). */
  videoId: string
  description?: string
  date?: string
  location?: string
}

// Tambahkan video baru di sini. Isi date/location bila sudah dikonfirmasi.
export const activities: Activity[] = [
  { id: 'kegiatan-1', fallbackTitle: 'Video kegiatan 1', videoId: 'm3LV9IPn3l8' },
  { id: 'kegiatan-2', fallbackTitle: 'Video kegiatan 2', videoId: 'bPmO79IL4IA' },
  { id: 'kegiatan-3', fallbackTitle: 'Video kegiatan 3', videoId: 'JoiJpDxHZRI' },
  { id: 'kegiatan-4', fallbackTitle: 'Video kegiatan 4', videoId: 'SVECK3tKLJw' },
]
