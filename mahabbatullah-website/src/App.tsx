import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Activities } from './components/sections/Activities'
import { Approach } from './components/sections/Approach'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Insights } from './components/sections/Insights'
import { Leadership } from './components/sections/Leadership'
import { Philosophy } from './components/sections/Philosophy'
import { SocialMedia } from './components/sections/SocialMedia'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-forest-deep"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Philosophy />
        <Approach />
        <Leadership />
        <Activities />
        <Insights />
        <SocialMedia />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
