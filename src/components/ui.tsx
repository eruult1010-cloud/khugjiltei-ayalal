import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import logo from '../assets/logo.jpg'

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

export function Heading({ eyebrow, title, children, light = false }: { eyebrow: string; title: string; children?: ReactNode; light?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      <p className={`eyebrow ${light ? 'text-aqua' : 'text-lagoon'}`}>{eyebrow}</p>
      <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      {children && <p className={`mt-5 leading-relaxed ${light ? 'text-white/75' : 'text-ocean/70'}`}>{children}</p>}
    </Reveal>
  )
}

// Албан ёсны лого: өнгө, харьцааг өөрчлөхгүй, цагаан суурин дээр байрлуулна.
export function Logo({ className = '' }: { className?: string }) {
  return <img src={logo} width={1105} height={410} alt="Хөгжилтэй Аялал компанийн лого" className={`w-auto ${className}`} />
}
