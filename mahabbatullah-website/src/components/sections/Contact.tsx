import { Mail } from 'lucide-react'
import { site } from '../../data/content'
import { socialMedia } from '../../data/socialMedia'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Contact() {
  const instagram = socialMedia.find((s) => s.id === 'instagram')!
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-forest py-14 text-ivory sm:py-24 lg:py-28">
      <Container className="grid gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
        <div>
          <h2 id="contact-title" className="text-[2rem] sm:text-[2.6rem] lg:text-5xl">
            Mari terhubung.
          </h2>
          <p className="mt-6 max-w-xl text-ivory/80">
            Untuk pertanyaan, undangan kegiatan, atau ajakan kolaborasi, kirim pesan melalui kanal resmi kami. Kami
            tidak mengumpulkan data kesehatan atau data pribadi lewat situs ini.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Button href={instagram.url} variant="gold">
            Kirim pesan lewat Instagram
            <span className="sr-only"> (tab baru)</span>
          </Button>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-12 items-center gap-3 text-ivory underline decoration-gold underline-offset-[6px]"
            >
              <Mail size={20} aria-hidden="true" />
              {site.email}
            </a>
          ) : (
            <p className="text-sm text-ivory/65">Alamat email resmi akan ditambahkan setelah dikonfirmasi.</p>
          )}
        </div>
      </Container>
    </section>
  )
}
