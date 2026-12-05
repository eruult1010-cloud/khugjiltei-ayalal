import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ease } from './ui'

export default function Dialog({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const root = document.getElementById('page')
    root?.setAttribute('inert', '')
    document.documentElement.style.overflow = 'hidden'
    ref.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close.current()
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      root?.removeAttribute('inert')
      document.documentElement.style.overflow = ''
      prev?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50 bg-ocean/80 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} onClick={(e) => e.stopPropagation()}
        initial={{ y: 60 }} animate={{ y: 0 }} exit={{ y: 60 }} transition={{ duration: 0.55, ease }}
        className="mx-auto h-full w-full max-w-6xl overflow-y-auto overscroll-contain bg-paper outline-none lg:mt-6 lg:h-[calc(100%-1.5rem)]">
        <div className="sticky top-0 z-10 h-0">
          <button onClick={onClose} aria-label="Хаах" className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-ocean shadow-lg transition hover:rotate-90"><X /></button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  )
}
