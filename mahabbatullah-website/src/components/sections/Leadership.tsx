import { ExternalLink, UserRound } from 'lucide-react'
import { leadership } from '../../data/leadership'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="bg-forest py-12 text-ivory sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="leadership-title"
          tone="dark"
          title="Orang di balik platform ini"
          description="Tokoh yang menjadi rujukan dan penggerak nilai Mahabbatullah Wamardhotillah."
        />
        <ul className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-2">
          {leadership.map((leader) => (
            <li key={leader.id} className="grid gap-5 border-t border-gold/60 pt-7 sm:gap-6 sm:pt-8 lg:grid-cols-[10rem_1fr]">
              <div className="mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden bg-forest-deep lg:mx-0 lg:w-40 lg:max-w-none">
                {leader.image ? (
                  <img
                    src={leader.image}
                    alt={`Potret ${leader.name}`}
                    loading="lazy"
                    width={400}
                    height={500}
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center text-sage/60" role="img" aria-label="Foto belum tersedia">
                    <UserRound size={52} strokeWidth={1.1} aria-hidden="true" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-2xl sm:text-[1.7rem]">{leader.name}</h3>
                {leader.title ? <p className="mt-1 text-gold">{leader.title}</p> : null}
                <p className="mt-4 text-[0.98rem] text-ivory/80">{leader.biography}</p>
                {!leader.verified ? (
                  <p className="mt-4">
                    <span className="inline-flex items-center rounded-full border border-dashed border-gold/70 px-3 py-0.5 text-xs font-medium text-gold">
                      Biografi menunggu verifikasi
                    </span>
                  </p>
                ) : null}
                {leader.references?.length ? (
                  <ul className="mt-6 grid gap-1">
                    {leader.references.map((ref) => (
                      <li key={ref.url}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-2 text-[0.93rem] text-sage underline decoration-sage/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory"
                        >
                          {ref.label}
                          <ExternalLink size={14} aria-hidden="true" />
                          <span className="sr-only">(tab baru)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
