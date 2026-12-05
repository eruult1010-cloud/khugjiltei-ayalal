import { company, nav, tel } from '../data/company'
import { destinations } from '../data/destinations'
import type { TypeFilter } from '../lib/search'
import { Facebook } from './icons'
import { Logo } from './ui'

export default function Footer({ onOpen, onFilter, onCredits }: { onOpen: (s: string) => void; onFilter: (t: TypeFilter) => void; onCredits: () => void }) {
  const link = 'block cursor-pointer py-1.5 text-left text-sm text-ocean/70 hover:text-lagoon'
  return (
    <footer className="bg-paper pt-20 pb-8">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.2fr_1fr]">
        <div>
          <div className="inline-block bg-white p-3"><Logo className="h-16" /></div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ocean/70">2014 оноос хойш гадаад болон дотоодын багц аялал зохион байгуулж буй тур оператор.</p>
          <a href={company.facebook} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-bold"><Facebook /> {company.facebookLabel}</a>
        </div>
        <nav aria-label="Доод цэс"><h2 className="eyebrow mb-3">Цэс</h2>{nav.map((n) => <a key={n.label} href={n.href} onClick={() => n.filter && onFilter(n.filter)} className={link}>{n.label}</a>)}</nav>
        <div><h2 className="eyebrow mb-3">Аяллын чиглэл</h2><div className="grid grid-cols-2 gap-x-4">{destinations.map((d) => <button key={d.slug} onClick={() => onOpen(d.slug)} className={link}>{d.name}</button>)}</div></div>
        <div>
          <h2 className="eyebrow mb-3">Холбоо барих</h2>
          {company.phones.map((p) => <a key={p} href={tel(p)} className={link}>{p}</a>)}
          <address className="mt-3 text-sm leading-relaxed text-ocean/70 not-italic">{company.address}</address>
        </div>
      </div>
      <div className="wrap mt-14 flex flex-wrap justify-between gap-3 border-t border-ocean/15 pt-6 text-xs text-ocean/60">
        <p>© {new Date().getFullYear()} {company.legal} · Вебсайтын танилцуулга демо</p>
        <button onClick={onCredits} className="cursor-pointer underline">Зургийн эх сурвалж</button>
      </div>
    </footer>
  )
}
