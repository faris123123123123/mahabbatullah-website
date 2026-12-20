import { navigation } from '../../data/navigation'
import { socialMedia } from '../../data/socialMedia'
import { site } from '../../data/content'
import { Container } from '../ui/Container'
import { SocialIcon } from '../ui/SocialIcon'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-deep text-ivory/80">
      <Container className="grid gap-10 py-14 sm:gap-12 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl text-ivory">{site.name}</p>
          <p className="mt-4 max-w-sm text-[0.97rem]">
            Platform pengembangan manusia yang seimbang melalui kesejahteraan mental, fisik, spiritual, dan sosial.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="font-sans text-sm font-medium text-gold">Jelajahi</h2>
          <ul className="mt-4 grid gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-9 items-center text-[0.97rem] transition-colors hover:text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-medium text-gold">Kanal resmi</h2>
          <ul className="mt-4 grid gap-1">
            {socialMedia.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-3 text-[0.97rem] transition-colors hover:text-ivory"
                >
                  <SocialIcon platform={s.id} size={18} />
                  {s.name}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-ivory/60 sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. Hak cipta dilindungi.</p>
          <p>Konten bersifat edukatif, bukan layanan medis.</p>
        </Container>
      </div>
    </footer>
  )
}
