import { activities } from '../../data/activities'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { PlaceholderBadge } from '../ui/Placeholder'

export function Activities() {
  return (
    <section id="activities" aria-labelledby="activities-title" className="py-16 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="activities-title"
          title="Kegiatan dan rekam jejak"
          description="Hanya kegiatan yang terdokumentasi dan disetujui untuk dipublikasikan yang akan tampil di sini."
        />
        <ol className="mt-14 border-t border-forest/20">
          {activities.map((a) => (
            <li
              key={a.id}
              className="grid gap-3 border-b border-forest/20 py-8 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <p className="text-[0.95rem] text-charcoal/70">{a.date ?? 'Tanggal menyusul'}</p>
              <div>
                <h3 className="text-2xl text-forest">{a.title}</h3>
                <p className="mt-2 max-w-xl text-charcoal/80">{a.description}</p>
                {a.location ? <p className="mt-1 text-sm text-charcoal/70">{a.location}</p> : null}
              </div>
              {!a.verified ? <PlaceholderBadge /> : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
