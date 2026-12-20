import { ArrowUpRight } from 'lucide-react'
import { insights } from '../../data/content'
import { socialMedia } from '../../data/socialMedia'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'

export function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="bg-sage-soft py-12 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading id="insights-title" title={insights.title} description={insights.intro} />
        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {insights.items.map((item) => {
            const link = socialMedia.find((s) => s.id === item.platform)!
            return (
              <li key={item.id} className="flex flex-col bg-white p-5 sm:p-7 lg:p-8">
                <span className="text-forest">
                  <SocialIcon platform={item.platform} size={26} />
                </span>
                <h3 className="mt-6 text-2xl text-forest sm:mt-8">{item.title}</h3>
                <p className="mt-3 flex-1 text-[0.98rem] text-charcoal/80">{item.text}</p>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-forest underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-gold-deep"
                >
                  {item.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">(tab baru)</span>
                </a>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
