import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { company, tel } from '../data/company'
import { categoryLabel, priceText, TBC, type Destination } from '../data/destinations'
import { photos } from '../data/images'
import { basics } from './Sections'
import Img from './Img'
import { ease } from './ui'

export default function Detail({ d, onBook }: { d: Destination; onBook: () => void }) {
  const [active, setActive] = useState(1)
  const current = d.photos[active] ?? d.photos[0]
  const facts = [
    ['Хугацаа', d.duration ?? TBC],
    [d.category === 'air' ? 'Нислэг' : 'Тээвэр', d.transport ?? TBC],
    ['Зочид буудал', d.hotel ?? (d.category === 'domestic' || !d.price ? TBC : '4–5 одтой сонголт')],
    ['Гарах өдөр, суудал', TBC],
  ]
  const known = d.price !== null

  return (
    <article>
      <div className="relative flex min-h-[62vh] items-end overflow-hidden text-white">
        <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease }}><Img k={d.photos[0]} eager /></motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-ocean/90 via-ocean/20 to-transparent" />
        <motion.div className="relative p-6 sm:p-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
          <p className="eyebrow text-aqua">{d.country} · {categoryLabel[d.category]}</p>
          <h2 className="display mt-3 text-5xl sm:text-7xl">{d.name}</h2>
        </motion.div>
      </div>

      <dl className="grid border-b border-ocean/10 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k} className="border-t border-ocean/10 px-6 py-5 sm:px-8">
            <dt className="text-[0.68rem] font-bold tracking-widest text-ocean/55 uppercase">{k}</dt>
            <dd className="mt-1 font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-12 p-6 sm:p-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0 space-y-12">
          <p className="display text-2xl leading-snug sm:text-3xl">{d.intro}</p>

          <section aria-label="Зургийн цомог">
            <h3 className="eyebrow text-lagoon">Зургийн цомог</h3>
            <figure className="mt-4">
              <div className="relative aspect-3/2 overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.div key={current} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                    <Img k={current} sizes="(min-width:1024px) 700px, 100vw" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <figcaption className="mt-2 text-xs text-ocean/60">{photos[current].alt} · Зураг: {photos[current].credit}</figcaption>
            </figure>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {d.photos.map((k, i) => (
                <button key={k} onClick={() => setActive(i)} aria-label={`Зураг ${i + 1}: ${photos[k].alt}`} aria-pressed={current === k}
                  className={`relative aspect-4/3 cursor-pointer overflow-hidden transition ${current === k ? 'ring-2 ring-sunset ring-offset-2' : 'opacity-70 hover:opacity-100'}`}>
                  <Img k={k} sizes="180px" />
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="eyebrow text-lagoon">Онцлох үзвэр</h3>
            <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-8">
              {d.highlights.map((h, i) => <li key={h} className="display flex gap-4 border-b border-ocean/15 py-4 text-2xl"><span className="text-sunset">{String(i + 1).padStart(2, '0')}</span>{h}</li>)}
            </ul>
          </section>

          <section>
            <h3 className="eyebrow text-lagoon">Багцад багтах үйлчилгээ</h3>
            {d.category !== 'domestic' && known ? (
              <>
                <ul className="mt-4 space-y-3">{basics.map(({ title }) => <li key={title} className="flex gap-3"><Check size={19} className="mt-0.5 shrink-0 text-lagoon" aria-hidden />{title}</li>)}</ul>
                <p className="mt-4 text-sm text-ocean/60">Энэ нь багцын үндсэн бүрдэл. Тухайн аяллын нарийвчилсан хөтөлбөрийг захиалахаас өмнө баталгаажуулна уу.</p>
              </>
            ) : <p className="mt-4 text-ocean/70">Энэ аяллын багцын бүрдлийг тодруулна.</p>}
          </section>

          <section>
            <h3 className="eyebrow text-lagoon">Аяллын мэдээлэл</h3>
            <ul className="mt-4 space-y-2 text-ocean/75">
              {d.info?.map((t) => <li key={t}>{t}</li>)}
              {d.category !== 'domestic' && <li>Визтэй орны хувьд бичиг баримт бүрдүүлэх зөвлөгөө өгнө.</li>}
              {d.category !== 'domestic' && <li>Гадаадад ашиглах Глобал SIM карт, дата интернэтийн шийдэлтэй.</li>}
              <li>Гарах огноо, суудлын боломж, өдөр тутмын хөтөлбөрийг тодруулна.</li>
            </ul>
          </section>
        </div>

        <aside>
          <div className="bg-sand p-7 lg:sticky lg:top-6">
            <p className="eyebrow text-ocean/60">{known ? 'Дундаж үнэ · том хүн' : 'Багцын үнэ'}</p>
            <p className="display mt-3 text-4xl">{priceText(d)}</p>
            {d.priceNotes?.map((n) => <p key={n} className="mt-2 text-sm font-semibold">{n}</p>)}
            <button onClick={onBook} className="btn mt-7 w-full bg-ocean text-white hover:bg-lagoon">Захиалга өгөх <ArrowRight size={17} /></button>
            <a href={tel(company.phones[0])} className="btn mt-3 w-full border border-ocean/30"><Phone size={16} /> {company.phones[0]}</a>
            <p className="mt-5 text-xs leading-relaxed text-ocean/65">Үнэ өөрчлөгдөж болзошгүй тул эцсийн нөхцөлийг оффисоос баталгаажуулна уу.</p>
          </div>
        </aside>
      </div>
    </article>
  )
}
