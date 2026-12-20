import { ArrowUpRight } from 'lucide-react'
import { socialMedia } from '../../data/socialMedia'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'

export function SocialMedia() {
  return (
    <section id="social" aria-labelledby="social-title" className="py-16 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="social-title"
          title="Ikuti perjalanan kami"
          description="Empat akun di bawah ini adalah satu-satunya kanal resmi Mahabbatullah Wamardhotillah."
        />
        <ul className="border-t border-forest/20">
          {socialMedia.map((s) => (
            <li key={s.id} className="border-b border-forest/20">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid min-h-24 grid-cols-[auto_1fr_auto] items-center gap-5 py-5 transition-colors hover:bg-white/70 sm:gap-7 sm:px-4"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-forest text-ivory transition-colors group-hover:bg-gold group-hover:text-forest-deep">
                  <SocialIcon platform={s.id} size={22} />
                </span>
                <span>
                  <span className="block font-display text-2xl text-forest">{s.name}</span>
                  <span className="block text-[0.93rem] text-charcoal/75">{s.handle}</span>
                </span>
                <ArrowUpRight
                  size={22}
                  aria-hidden="true"
                  className="text-forest transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only">(tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
