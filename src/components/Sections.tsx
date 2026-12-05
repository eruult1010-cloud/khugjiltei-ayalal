import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Bed, Binoculars, CalendarCheck, Facebook, FileCheck, Globe2, Languages, MapPin, Phone, Plane, ShieldCheck, Smartphone, Sunset, Utensils, Wallet, CreditCard, ArrowRight } from './icons'
import { company, tel } from '../data/company'
import Img from './Img'
import { Heading, Reveal } from './ui'

const advantages = [
  [CalendarCheck, '2014 оноос хойш', 'Аялал жуулчлалын салбарт үйл ажиллагаа явуулж байна.'],
  [Globe2, 'Гадаад, дотоод аялал', 'Гадаад болон дотоодын багц аялал зохион байгуулдаг.'],
  [Bed, '4–5 одтой буудал', 'Тав тухтай зочид буудлын сонголт.'],
  [Languages, 'Монгол хэлтэй хөтөч', 'Эх хэлээрээ ойлгож, санаа амар аялна.'],
  [ShieldCheck, 'Аяллын даатгал', 'Гадаад зорчигчийн аяллын даатгал.'],
  [FileCheck, 'Визийн зөвлөгөө', 'Визийн материал бүрдүүлэх зөвлөгөө.'],
  [Smartphone, 'Холбоотой байх', 'Глобал SIM карт болон дата интернэтийн шийдэл.'],
  [Sunset, 'Чөлөөт цаг', 'Хөтөлбөрөөс гадна амрах, дэлгүүр хэсэх сонголт.'],
] as const

export function Why() {
  return (
    <section id="why" className="bg-ocean py-24 text-white sm:py-32">
      <div className="wrap">
        <Heading light eyebrow="Яагаад бид гэж?" title="Та амрахад л анхаар. Бэлтгэлд нь бид тусална." />
        <ul className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([Icon, t, text], i) => (
            <li key={t} className="group bg-ocean p-7 transition-colors duration-500 hover:bg-ocean-2">
              <Reveal delay={(i % 4) * 0.08}>
                <Icon size={30} strokeWidth={1.3} className="text-aqua transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
                <h3 className="display mt-8 text-[1.7rem]">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const basics = [
  { icon: Plane, title: 'Хоёр талын онгоцны тийз эсвэл газрын унаа' },
  { icon: Bed, title: '4–5 одтой зочид буудал' },
  { icon: Utensils, title: 'Хөтөлбөрт заасан хоол' },
  { icon: Binoculars, title: 'Үзвэр үйлчилгээ' },
  { icon: ShieldCheck, title: 'Гадаад зорчигчийн аяллын даатгал' },
  { icon: Languages, title: 'Монгол хэлтэй хөтөч' },
]
const extras = [
  { icon: FileCheck, title: 'Визийн зөвлөгөө' },
  { icon: Smartphone, title: 'Глобал SIM болон дата интернэтийн шийдэл' },
  { icon: Sunset, title: 'Чөлөөт цагийн сонголт' },
]

export function Inclusions() {
  return (
    <section id="included" className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <Heading eyebrow="Багц аялал" title="Аяллын багцад юу багтдаг вэ?">Үндсэн бүрдэл. Чиглэл бүрийн нарийвчилсан нөхцөлийг захиалахаас өмнө баталгаажуулна.</Heading>
        <Reveal delay={0.15} className="mt-10 bg-sand p-7">
          <h3 className="eyebrow text-ocean/60">Нэмэлт дэмжлэг</h3>
          <ul className="mt-4 space-y-4">{extras.map(({ icon: I, title }) => <li key={title} className="flex items-center gap-4 font-semibold"><I size={21} className="shrink-0 text-lagoon" aria-hidden />{title}</li>)}</ul>
        </Reveal>
      </div>
      <ol className="border-t border-ocean/20">
        {basics.map(({ icon: I, title }, i) => (
          <li key={title} className="border-b border-ocean/20">
            <Reveal delay={i * 0.05} className="group flex items-center gap-5 py-7 sm:gap-8">
              <span className="display w-8 text-xl text-sunset">{String(i + 1).padStart(2, '0')}</span>
              <span className="display flex-1 text-2xl transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">{title}</span>
              <I size={28} strokeWidth={1.3} className="shrink-0 text-lagoon" aria-hidden />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Payment() {
  return (
    <section id="payment" className="bg-linear-to-br from-sand via-[#f3ddc8] to-[#eec6a8] py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <Heading eyebrow="Төлбөр" title="Төлбөрийн уян хатан нөхцөл">Бэлнээр төлөх, эсвэл Ard, Simple, ArdPay зэрэг зээлийн аппликейшн ашиглан хуваан төлөх боломжтой. Хуваан төлөх нөхцөл нь тухайн үйлчилгээ үзүүлэгчийн журмаар тодорхойлогдоно.</Heading>
        <ul className="grid grid-cols-2 gap-px bg-ocean/15">
          {['Бэлэн төлбөр', 'Ard', 'Simple', 'ArdPay'].map((p, i) => {
            const I = i === 0 ? Wallet : CreditCard
            return (
              <li key={p} className="bg-paper p-7 sm:p-10">
                <Reveal delay={i * 0.08}><I size={26} strokeWidth={1.4} className="text-lagoon" aria-hidden /><p className="display mt-6 text-3xl">{p}</p><p className="mt-1 text-xs text-ocean/60">{i === 0 ? 'Бэлнээр төлөх' : 'Хуваан төлөх боломж'}</p></Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  const story = [
    ['2014', 'Эхлэл', 'Гадаад, дотоодын багц аялал жуулчлалын үйлчилгээг эрхэлж эхэлсэн.'],
    ['Өнөөдөр', 'Олон чиглэл', 'Нислэгтэй, газрын болон хурдны галт тэрэгтэй, дотоод аяллуудыг зохион байгуулж байна.'],
    ['Дараа нь', 'Таны аялал', 'Бэлтгэл зөвлөгөөнөөс эхлээд хөтөчтэй аялал хүртэл хамт байна.'],
  ]
  return (
    <section id="about" className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-2">
      <div ref={ref} className="relative min-h-[26rem] overflow-hidden lg:min-h-[40rem]">
        <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0"><Img k="about" sizes="(min-width:1024px) 50vw, 100vw" /></motion.div>
      </div>
      <div className="self-center">
        <Heading eyebrow="Бидний тухай" title={company.legal}>2014 оноос хойш гадаад болон дотоодын багц аялал зохион байгуулж буй Монголын тур оператор.</Heading>
        <ol className="mt-12 border-l border-ocean/20">
          {story.map(([year, t, text], i) => (
            <li key={year} className="relative pb-9 pl-8 last:pb-0">
              <span aria-hidden className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-sunset" />
              <Reveal delay={i * 0.12}>
                <p className="display text-4xl text-lagoon">{year}</p>
                <h3 className="mt-1 font-bold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ocean/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Contact({ onBook }: { onBook: () => void }) {
  return (
    <section id="contact" className="bg-ocean py-24 text-white sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <Heading light eyebrow="Холбоо барих" title="Аяллаа хамт төлөвлөе">Утсаар залгах, Facebook хуудсаар бичих эсвэл оффист зочлоорой.</Heading>
          <ul className="mt-10">
            {company.phones.map((p) => (
              <li key={p} className="border-b border-white/15">
                <a href={tel(p)} className="group flex items-center justify-between py-4"><span className="display text-4xl transition-transform group-hover:translate-x-2">{p}</span><Phone className="text-aqua" aria-hidden /></a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onBook} className="btn bg-sunset text-ocean hover:bg-sand">Аяллын хүсэлт бөглөх <ArrowRight size={17} /></button>
            <a href={company.facebook} target="_blank" rel="noreferrer" className="btn border border-white/50 hover:bg-white hover:text-ocean"><Facebook size={17} /> Facebook хуудас</a>
          </div>
        </div>
        <Reveal className="flex flex-col">
          <div className="relative grid min-h-80 flex-1 place-items-center overflow-hidden bg-ocean-2 p-8 text-center">
            <div aria-hidden className="absolute inset-0 opacity-20 [background-image:linear-gradient(#7fd6cd55_1px,transparent_1px),linear-gradient(90deg,#7fd6cd55_1px,transparent_1px)] [background-size:44px_44px]" />
            <div className="relative max-w-sm">
              <MapPin size={40} strokeWidth={1.2} className="mx-auto text-sunset" aria-hidden />
              <address className="display mt-5 text-2xl not-italic">{company.address}</address>
              <a href={company.map} target="_blank" rel="noreferrer" className="btn mt-6 bg-white text-ocean">Google Maps дээр хайх</a>
              <p className="mt-4 text-xs text-white/60">Газрын зургийн байршлын цэгийг компаниас баталгаажуулсны дараа энд суулгана.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
