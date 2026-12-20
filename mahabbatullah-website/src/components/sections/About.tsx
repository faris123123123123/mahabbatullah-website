import { about } from '../../data/content'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-14 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading id="about-title" title={about.title} />
        <div>
          <div className="max-w-[38rem] space-y-5 text-charcoal/90">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid gap-0 border-t border-forest/20 sm:mt-12">
            <div className="grid gap-2 border-b border-forest/20 py-7 sm:grid-cols-[8rem_1fr] sm:gap-8">
              <dt className="font-display text-xl text-forest">Visi</dt>
              <dd className="max-w-[34rem]">{about.vision}</dd>
            </div>
            <div className="grid gap-2 border-b border-forest/20 py-7 sm:grid-cols-[8rem_1fr] sm:gap-8">
              <dt className="font-display text-xl text-forest">Misi</dt>
              <dd>
                <ol className="grid list-decimal gap-3 pl-5 text-charcoal/90 marker:text-gold-deep">
                  {about.missions.map((mission) => (
                    <li key={mission}>{mission}</li>
                  ))}
                </ol>
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  )
}
