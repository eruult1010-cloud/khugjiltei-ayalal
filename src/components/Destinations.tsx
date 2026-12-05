import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Clock, RotateCcw } from 'lucide-react'
import { destinations, money, priceText, seasonal, type Destination } from '../data/destinations'
import { emptyQuery, search, type Query, type TypeFilter } from '../lib/search'
import Img from './Img'
import { ease, Heading, Reveal } from './ui'

const tabs: [TypeFilter, string][] = [['all', 'Бүгд'], ['abroad', 'Гадаад'], ['air', 'Нислэгтэй'], ['land', 'Газар, галт тэрэг'], ['domestic', 'Дотоод']]

function Card({ d, wide, index, onOpen }: { d: Destination; wide: boolean; index: number; onOpen: () => void }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease }} className={`group flex flex-col ${wide ? 'md:col-span-2' : ''}`}>
      <button onClick={onOpen} tabIndex={-1} aria-hidden className={`relative block w-full cursor-pointer overflow-hidden ${wide ? 'aspect-4/5 md:aspect-16/10' : 'aspect-4/5 md:aspect-auto md:min-h-[26rem] md:flex-1'}`}>
        <Img k={d.photos[0]} sizes={wide ? '(min-width:768px) 66vw, 100vw' : '(min-width:768px) 33vw, 100vw'} className="group-hover:scale-107" />
        <span className="absolute inset-0 bg-linear-to-t from-ocean/70 via-transparent to-transparent" />
        <span className="eyebrow absolute bottom-5 left-5 text-white">{d.country}</span>
        <span className="absolute top-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-white text-ocean opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={20} /></span>
      </button>
      <div className="pt-5">
        <h3 className="display text-3xl">{d.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ocean/70">{d.short}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-ocean/15 pt-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-ocean/60"><Clock size={13} aria-hidden /> {d.duration ?? 'Хугацаа тодруулна'}</p>
            {d.price && <p className="mt-2 text-[0.68rem] font-bold tracking-wider text-lagoon uppercase">Дундаж үнэ · том хүн</p>}
            <p className="text-lg font-bold">{priceText(d)}</p>
          </div>
          <button onClick={onOpen} aria-label={`${d.name}: дэлгэрэнгүй`} className="btn border border-ocean/25 px-5 hover:border-ocean hover:bg-ocean hover:text-white">Дэлгэрэнгүй</button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Destinations({ query, setQuery, onOpen, onBook }: { query: Query; setQuery: (q: Query) => void; onOpen: (slug: string) => void; onBook: (name: string) => void }) {
  const results = search(destinations, query)
  const filtered = query.slug !== '' || query.type !== 'all' || query.duration !== 'any'
  // Шүүлтгүй үед редакцийн хэмнэл: мөр бүр нэг том, нэг жижиг зурагтай.
  const isWide = (i: number) => !filtered && i < 8 && (i % 4 === 0 || i % 4 === 3)

  return (
    <section id="destinations" className="wrap py-24 sm:py-32">
      <Heading eyebrow="Аяллын чиглэл" title="Дараагийн дурсамж хаана эхлэх вэ?">Тропикийн арлаас эх орны говь, нуур хүртэл.</Heading>
      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-ocean/15" role="group" aria-label="Аяллын төрлөөр шүүх">
        {tabs.map(([v, label]) => (
          <button key={v} onClick={() => setQuery({ ...query, slug: '', type: v })} aria-pressed={query.type === v} className={`relative cursor-pointer py-3 text-sm font-bold transition-colors ${query.type === v ? 'text-ocean' : 'text-ocean/50 hover:text-ocean'}`}>
            {label}
            {query.type === v && <motion.span layoutId="tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-sunset" />}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ocean/70">
        <p><strong className="text-ocean">{results.length}</strong> аялал олдлоо{query.duration !== 'any' && ' · хугацаа нь тодорхойгүй аяллуудыг оруулаагүй'}</p>
        {filtered && <button onClick={() => setQuery({ ...emptyQuery, travelers: query.travelers })} className="flex cursor-pointer items-center gap-2 py-2 font-bold text-lagoon"><RotateCcw size={14} /> Шүүлт арилгах</button>}
      </div>
      {filtered && results.some((d) => d.price) && (
        <p className="mt-1 text-xs text-ocean/60">{query.travelers} том хүний урьдчилсан дүн хамгийн бага үнээр: {results.filter((d) => d.price).slice(0, 3).map((d) => `${d.name} — ${money(d.price![0] * query.travelers)}`).join(' · ')}. Эцсийн үнийг оффисоос баталгаажуулна.</p>
      )}
      <div className="mt-8 grid gap-x-7 gap-y-14 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((d, i) => <Card key={d.slug} d={d} index={i} wide={isWide(i)} onOpen={() => onOpen(d.slug)} />)}
        </AnimatePresence>
      </div>
      {results.length === 0 && (
        <div className="bg-sand px-6 py-16 text-center">
          <p className="display text-3xl">Тохирох аялал олдсонгүй</p>
          <p className="mt-3 text-sm text-ocean/70">Өөр хугацаа эсвэл төрөл сонгоод дахин хайна уу.</p>
          <button onClick={() => setQuery(emptyQuery)} className="btn mt-6 bg-ocean text-white">Бүх аяллыг харах</button>
        </div>
      )}

      <div id="seasonal" className="mt-28">
        <Heading eyebrow="Улирлын чиглэл" title="Улирал бүрийн шинэ тэнгэрийн хаяа">Япон, Солонгос, Вьетнам, Дубай зэрэг чиглэлд улирлын чанартай шууд нислэгтэй аяллууд зарладаг. Үнэ, нислэгийн хуваарийг тодруулна.</Heading>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:flex lg:h-[30rem]">
          {seasonal.map((s, i) => (
            <li key={s.name} className="group relative h-72 overflow-hidden transition-[flex-grow] duration-700 lg:h-auto lg:flex-1 lg:focus-within:grow-[2] lg:hover:grow-[2]">
              <Reveal delay={i * 0.1} className="absolute inset-0">
                <Img k={s.photo} sizes="(min-width:1024px) 40vw, 100vw" className="group-hover:scale-105" />
                <span className="absolute inset-0 bg-linear-to-t from-ocean/85 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <h3 className="display text-4xl">{s.name}</h3>
                  <p className="mt-1 text-xs text-white/75">Үнэ, огноо тодруулна</p>
                  <button onClick={() => onBook(s.name)} className="mt-3 cursor-pointer border-b border-aqua py-1 text-sm font-bold">Мэдээлэл авах<span className="sr-only">: {s.name}</span></button>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
