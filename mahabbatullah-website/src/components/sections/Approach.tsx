import { Activity, Brain, Moon, Users } from 'lucide-react'
import type { ComponentType } from 'react'
import { approachNote, dimensions } from '../../data/content'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const icons: Record<string, ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>> = {
  brain: Brain,
  activity: Activity,
  moon: Moon,
  users: Users,
}

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="py-14 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="approach-title"
          title="Empat dimensi, satu perjalanan"
          description="Setiap dimensi punya perannya sendiri. Kekuatan pendekatan ini ada pada cara keempatnya saling menopang."
        />
        <ul className="mt-10 grid gap-px overflow-hidden border border-forest/15 bg-forest/15 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {dimensions.map((d) => {
            const Icon = icons[d.icon]
            return (
              <li key={d.id} className="group bg-white p-6 transition-colors duration-300 hover:bg-forest hover:text-ivory sm:p-8">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-sage-soft text-forest transition-colors duration-300 group-hover:bg-gold group-hover:text-forest-deep">
                  <Icon size={22} strokeWidth={1.6} aria-hidden={true} />
                </span>
                <h3 className="mt-8 text-2xl text-forest transition-colors duration-300 group-hover:text-ivory">{d.title}</h3>
                <p className="mt-4 text-[0.98rem] text-charcoal/80 transition-colors duration-300 group-hover:text-ivory/85">
                  {d.text}
                </p>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 max-w-2xl border-l-2 border-gold pl-5 text-[0.95rem] text-charcoal/75 sm:mt-8">{approachNote}</p>
      </Container>
    </section>
  )
}
