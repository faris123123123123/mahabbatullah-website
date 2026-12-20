# Mahabbatullah Wamardhotillah — Website

Situs resmi **Mahabbatullah Wamardhotillah**, platform *Integrated Human Development* yang berfokus pada kesejahteraan mental, fisik, spiritual, dan sosial.

Spesifikasi proyek ada di [`docs/PRD.md`](docs/PRD.md) dan [`docs/SDD.md`](docs/SDD.md).

## Teknologi

React 19 · Vite · TypeScript · Tailwind CSS v4 · Lucide React · font self-hosted (Playfair Display, DM Sans) · Vercel

Tidak ada backend, database, login, pembayaran, atau pengumpulan data pengunjung (sesuai PRD).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + build ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

```
docs/                PRD.md, SDD.md
public/              favicon, og-image, robots.txt, sitemap.xml
src/
  components/
    layout/          Navbar, Footer
    sections/        Hero, About, Philosophy, Approach, Leadership,
                     Activities, Insights, SocialMedia, Contact
    ui/              Button, Container, SectionHeading, SocialIcon, OctagramMark
  data/              seluruh konten (mudah diperbarui)
  hooks/ lib/ styles/
```

## Memperbarui konten

Semua teks dan tautan ada di `src/data/`:

| File | Isi |
| --- | --- |
| `leadership.ts` | Profil pimpinan. Isi `title`, `biography`, `image`, lalu set `verified: true`. |
| `activities.ts` | Kegiatan. Ganti entri placeholder dengan kegiatan terdokumentasi. |
| `socialMedia.ts` | Akun resmi. |
| `content.ts` | Teks hero, tentang, filosofi, empat dimensi, wawasan, dan `site.email`. |

Foto diletakkan di `public/images/` (disarankan WebP, rasio potret 4:5).

## Konten placeholder yang perlu dilengkapi

- Biografi, gelar/jabatan resmi, dan foto Dato' Aidit Bin Ghazali dan Hasan Abu Faris
- Misi resmi dan deskripsi organisasi
- Kegiatan dan dokumentasi (tanggal, lokasi, sumber)
- Email resmi (`site.email`) bila tersedia
- Logo resmi dan foto yang sudah mendapat izin publikasi

Jangan menambahkan informasi yang belum diverifikasi.

## Deploy

Vercel mendeteksi Vite otomatis. Build command `npm run build`, output `dist` (lihat `vercel.json`).
