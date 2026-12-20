import { hero } from '../../data/content'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-white text-forest">
      <Container className="grid items-center gap-8 pb-16 pt-28 sm:gap-12 sm:pb-20 sm:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-28 lg:pt-40">
        <div>
          <p className="text-[0.95rem] text-gold-deep">Holistic Human Development</p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(2rem,7vw,2.4rem)] leading-[1.1] sm:text-[clamp(2.4rem,5vw,3.4rem)] lg:text-[4.1rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-7 max-w-xl text-[1.0625rem] text-charcoal/80 sm:text-lg">{hero.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Button href="#approach" variant="gold">
              Kenali empat dimensi
            </Button>
            <Button href="#about" variant="secondary">
              Tentang kami
            </Button>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[17rem] items-center justify-center sm:max-w-[22rem] lg:max-w-none">
          <img
            src="/images/logo-mahabbatullah.png"
            alt="Logo Mahabbatullah Wamardhotillah"
            width="768"
            height="820"
            className="h-auto w-full object-contain"
          />
        </div>
      </Container>
    </section>
  )
}
