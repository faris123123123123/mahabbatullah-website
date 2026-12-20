export interface Leader {
  id: string
  name: string
  /** Gelar/jabatan resmi. Kosongkan sampai disetujui. */
  title?: string
  biography: string
  /** Path foto di /public/images, hanya setelah izin publikasi. */
  image?: string
  verified: boolean
  references?: { label: string; url: string }[]
}

// Jangan menambahkan gelar, jabatan, riwayat, atau hubungan sebelum diverifikasi (PRD FR-05).
export const leadership: Leader[] = [
  {
    id: 'dato-aidit',
    name: "Dato' Aidit Bin Ghazali",
    biography:
      "Dato' Aidit bin Ghazali adalah seorang akademisi, ekonom Islam, penulis, serta tokoh dakwah dan kepemimpinan asal Malaysia yang lahir pada 8 Juli 1959 di Gombak Setia, Selangor, Malaysia.",
    image: '/images/dato-aidit-bin-ghazali.webp',
    verified: true,
    references: [
      {
        label: 'Profil di Simply Islam',
        url: 'https://simplyislam.sg/our-scholars/dato-aidit-bin-ghazali/',
      },
      {
        label: 'Kuliah umum di FSH UIN Jakarta',
        url: 'https://www.fsh.uinjkt.ac.id/id/kuliah-umum-dosen-tamu-fiqih-peradaban-menuju-terwujudnya-masyarakat-madani',
      },
    ],
  },
  {
    id: 'hasan-abu-faris',
    name: 'Hasan Abu Faris',
    biography:
      'Hasan Abu Faris adalah seorang motivator, penulis buku, pengisi kajian keislaman—khususnya tema pranikah dan keluarga—sekaligus pegiat dakwah dan travel umrah yang berbasis di Bandung, Indonesia.',
    image: '/images/hasan-abu-faris.webp',
    verified: true,
    references: [
      { label: 'Instagram @hasanabufaris', url: 'https://www.instagram.com/hasanabufaris/' },
    ],
  },
]
