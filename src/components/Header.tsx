import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { company, nav, tel } from '../data/company'
import type { TypeFilter } from '../lib/search'
import { ease, Logo } from './ui'

export default function Header({ onFilter, onBook }: { onFilter: (t: TypeFilter) => void; onBook: () => void }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const go = (filter?: TypeFilter) => { setOpen(false); if (filter) onFilter(filter) }

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid || open ? 'bg-paper text-ocean shadow-[0_1px_0_#06293f1a]' : 'bg-linear-to-b from-ocean/70 to-transparent text-white'}`}>
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <a href="#home" onClick={() => go()} className={`shrink-0 bg-white px-3 py-1.5 transition-all duration-500 ${solid || open ? '' : 'rounded-sm'}`}>
          <Logo className="h-11" />
        </a>
        <nav aria-label="Үндсэн цэс" className="hidden items-center gap-6 text-[0.82rem] font-semibold xl:flex">
          {nav.map((n) => (
            <a key={n.label} href={n.href} onClick={() => go(n.filter)} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => { go(); onBook() }} className={`btn hidden sm:inline-flex ${solid || open ? 'bg-ocean text-white hover:bg-lagoon' : 'bg-white text-ocean hover:bg-sand'}`}>Захиалга өгөх</button>
          <button className="grid size-12 cursor-pointer place-items-center xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Цэс хаах' : 'Цэс нээх'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Гар утасны цэс" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease }}
            className="h-[calc(100dvh-5rem)] overflow-y-auto bg-paper px-6 pt-4 pb-10 text-ocean xl:hidden">
            {nav.map((n, i) => (
              <motion.a key={n.label} href={n.href} onClick={() => go(n.filter)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}
                className="display block border-b border-ocean/10 py-4 text-3xl">{n.label}</motion.a>
            ))}
            <button onClick={() => { go(); onBook() }} className="btn mt-6 w-full bg-ocean text-white">Захиалга өгөх</button>
            <a href={tel(company.phones[0])} className="btn mt-3 w-full border border-ocean/20"><Phone size={16} /> {company.phones[0]}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
