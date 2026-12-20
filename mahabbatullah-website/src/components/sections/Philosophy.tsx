import { philosophy } from '../../data/content'
import { Container } from '../ui/Container'

export function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="bg-sage-soft py-12 sm:py-24 lg:py-32">
      <Container className="grid gap-10 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <h2 id="philosophy-title" className="text-[2rem] text-forest sm:text-[2.6rem] lg:text-5xl">
            {philosophy.title}
          </h2>
          <p className="mt-6 max-w-[34rem] font-display text-xl leading-relaxed text-forest/90 sm:mt-8 sm:text-[1.45rem]">
            {philosophy.lead}
          </p>
        </div>
        <dl className="self-end border-t border-forest/25">
          {philosophy.values.map((v) => (
            <div key={v.term} className="grid gap-1 border-b border-forest/25 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-6">
              <dt className="font-display text-xl text-forest">{v.term}</dt>
              <dd className="text-charcoal/85">{v.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
