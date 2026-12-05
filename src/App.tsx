import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import Destinations from './components/Destinations'
import Dialog from './components/Dialog'
import Detail from './components/Detail'
import { About, Contact, Inclusions, Payment, Why } from './components/Sections'
import Booking, { type Prefill } from './components/Booking'
import Footer from './components/Footer'
import { destinations } from './data/destinations'
import { photos } from './data/images'
import { emptyQuery, type Query, type TypeFilter } from './lib/search'

const fromHash = () => destinations.find((d) => `#aylal/${d.slug}` === window.location.hash)?.slug ?? null
const scrollTo = (id: string) => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())

export default function App() {
  const [query, setQuery] = useState<Query>(emptyQuery)
  const [open, setOpen] = useState<string | null>(fromHash)
  const [credits, setCredits] = useState(false)
  const [prefill, setPrefill] = useState<Prefill>({ destination: '', key: 0 })
  const { scrollYProgress } = useScroll()
  const current = destinations.find((d) => d.slug === open)

  // Дэлгэрэнгүй цонх нь хаягтай: холбоосоор хуваалцах, "буцах" товчоор хаах боломжтой.
  useEffect(() => {
    const sync = () => setOpen(fromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const openTrip = useCallback((slug: string) => { window.location.hash = `aylal/${slug}` }, [])
  const closeTrip = useCallback(() => { history.replaceState(null, '', window.location.pathname + window.location.search); setOpen(null) }, [])

  const filter = (type: TypeFilter) => setQuery((q) => ({ ...q, slug: '', type, duration: 'any' }))
  const book = (destination = '') => {
    setPrefill({ destination, adults: query.travelers, key: Date.now() })
    setTimeout(() => scrollTo('booking'), open ? 380 : 0)
    if (open) closeTrip()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div id="page">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-white focus:p-3">Үндсэн агуулга руу очих</a>
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-45 h-0.5 origin-left bg-sunset" />
        <Header onFilter={filter} onBook={() => book()} />
        <main id="main">
          <Hero />
          <SearchBar query={query} onSearch={(q) => { setQuery(q); scrollTo('destinations') }} />
          <Destinations query={query} setQuery={setQuery} onOpen={openTrip} onBook={book} />
          <Why />
          <Inclusions />
          <Booking prefill={prefill} />
          <Payment />
          <About />
          <Contact onBook={() => book()} />
        </main>
        <Footer onOpen={openTrip} onFilter={filter} onCredits={() => setCredits(true)} />
      </div>
      <AnimatePresence>
        {current && <Dialog key={current.slug} label={current.name} onClose={closeTrip}><Detail d={current} onBook={() => book(current.name)} /></Dialog>}
        {credits && (
          <Dialog key="credits" label="Зургийн эх сурвалж" onClose={() => setCredits(false)}>
            <div className="p-6 sm:p-12">
              <h2 className="display text-4xl">Зургийн эх сурвалж</h2>
              <p className="mt-3 text-sm text-ocean/70">Танилцуулгын зургууд. Албан ёсоор нийтлэхээс өмнө байршил, эрхийг дахин шалгана.</p>
              <ul className="mt-6 columns-1 gap-8 text-sm sm:columns-2">
                {Object.values(photos).map((p) => <li key={p.id} className="mb-3 break-inside-avoid"><a href={p.source} target="_blank" rel="noreferrer" className="underline">{p.alt}</a><br /><span className="text-ocean/60">{p.credit} · {p.license}</span></li>)}
              </ul>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
