import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { site } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Container } from '../ui/Container'
import { cn } from '../../lib/cn'

const ids = navigation.map((n) => n.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const linkItems = navigation.filter((n) => n.id !== 'contact')

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        'border-b border-forest/10 bg-white/95 backdrop-blur',
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 leading-none text-forest transition-colors"
          aria-label={`${site.name}, ke beranda`}
        >
          <img src="/images/logo-mahabbatullah.png" alt="" width="44" height="44" className="size-10 shrink-0 object-contain sm:size-11" />
          <span className="flex min-w-0 flex-col">
            <span className="font-display text-[clamp(1.05rem,4vw,1.35rem)] font-medium">{site.shortName}</span>
            <span className="mt-1 text-[0.7rem] tracking-[0.18em] text-gold-deep">
              Wamardhotillah
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {linkItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative py-2 text-[0.92rem] transition-colors',
                    'text-charcoal hover:text-forest',
                    active === item.id &&
                      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold after:content-['']",
                    active === item.id && 'text-forest',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={cn(
              'hidden min-h-11 items-center rounded-full px-6 text-[0.92rem] font-medium transition-colors sm:inline-flex',
              'bg-forest text-ivory hover:bg-forest-deep',
            )}
          >
            Hubungi Kami
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={cn(
              'inline-flex size-11 items-center justify-center rounded-full lg:hidden',
              'text-forest',
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ivory lg:hidden"
      >
        <Container>
          <ul className="flex flex-col py-4">
            {navigation.map((item) => (
              <li key={item.id} className="border-b border-forest/10">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'flex min-h-14 items-center font-display text-2xl',
                    active === item.id ? 'text-gold-deep' : 'text-forest',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </header>
  )
}
