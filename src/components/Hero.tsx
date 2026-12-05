import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import Img from './Img'
import { ease } from './ui'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay, ease } })

  return (
    <section id="home" ref={ref} className="relative flex min-h-[max(40rem,100svh)] items-end overflow-hidden bg-ocean text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div className="absolute inset-0" initial={{ scale: reduce ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: 3.2, ease }}>
          <Img k="hero" eager />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ocean/90 via-ocean/25 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ocean/55 to-transparent" />
      <div className="wrap relative pt-32 pb-36 sm:pb-44">
        <motion.p {...rise(0.15)} className="eyebrow text-aqua">2014 оноос хойш · Тур оператор</motion.p>
        <motion.h1 {...rise(0.3)} className="display mt-5 max-w-4xl text-[clamp(3.2rem,9vw,7.5rem)]">Дэлхийг хамтдаа <em className="text-sand">нээцгээе</em></motion.h1>
        <motion.p {...rise(0.5)} className="mt-6 max-w-md text-lg leading-relaxed text-white/85">Таны мөрөөдлийн аялал бидний төлөвлөгөөнөөс эхэлнэ.</motion.p>
        <motion.div {...rise(0.65)} className="mt-9 flex flex-wrap gap-3">
          <a href="#destinations" className="btn bg-sunset text-ocean hover:bg-sand">Аяллаа сонгох <ArrowRight size={17} /></a>
          <a href="#about" className="btn border border-white/60 hover:bg-white hover:text-ocean">Бидний тухай</a>
        </motion.div>
      </div>
      <a href="#search" aria-label="Доош гүйлгэх" className="absolute right-6 bottom-28 hidden flex-col items-center gap-3 text-xs tracking-widest lg:flex">
        <span className="[writing-mode:vertical-rl]">ДООШ</span>
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}><ArrowDown size={18} /></motion.span>
      </a>
    </section>
  )
}
