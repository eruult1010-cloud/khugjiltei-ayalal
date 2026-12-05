import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { destinations, seasonal } from '../data/destinations'
import { company, tel } from '../data/company'
import { isDemo, submitBooking, today, validate, type BookingRequest, type Errors } from '../lib/booking'
import Img from './Img'
import { Heading } from './ui'

export interface Prefill { destination: string; adults?: number; key: number }
const blank: BookingRequest = { destination: '', lastName: '', firstName: '', phone: '', email: '', adults: 2, children: 0, date: '', note: '' }

function Field({ id, label, error, wide, children }: { id: string; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-[#b3261e]">{error}</p>}
    </div>
  )
}

export default function Booking({ prefill }: { prefill: Prefill }) {
  const [v, setV] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'failed'>('idle')
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!prefill.key) return
    setStatus('idle')
    setV((s) => ({ ...s, destination: prefill.destination || s.destination, adults: prefill.adults ?? s.adults }))
  }, [prefill])
  useEffect(() => { if (status === 'done') done.current?.focus() }, [status])

  const props = (k: keyof BookingRequest) => ({
    id: k, name: k, className: 'field', value: v[k],
    'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      const value = k === 'adults' || k === 'children' ? (e.target.value === '' ? NaN : Number(e.target.value)) : e.target.value
      const next = { ...v, [k]: value }
      setV(next)
      if (errors[k]) setErrors({ ...errors, [k]: validate(next)[k] })
    },
  })
  const num = (k: 'adults' | 'children') => ({ ...props(k), value: Number.isNaN(v[k]) ? '' : v[k], type: 'number', inputMode: 'numeric' as const })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.current?.querySelector<HTMLElement>(`#${first}`)?.focus(); return }
    setStatus('loading')
    try { await submitBooking(v); setStatus('done') } catch { setStatus('failed') }
  }

  return (
    <section id="booking" className="grid bg-white lg:grid-cols-[1fr_1.35fr]">
      <div className="relative flex min-h-96 items-end overflow-hidden text-white">
        <Img k="booking" sizes="(min-width:1024px) 45vw, 100vw" />
        <div className="absolute inset-0 bg-linear-to-t from-ocean/90 to-ocean/10" />
        <div className="relative p-8 sm:p-12">
          <Heading light eyebrow="Захиалга" title="Аяллаа эхлүүлэх">Мэдээллээ бөглөөд хүсэлтээ бүртгүүлнэ үү.</Heading>
        </div>
      </div>
      <div className="px-5 py-14 sm:px-12">
        <AnimatePresence mode="wait">
          {status === 'done' ? (
            <motion.div key="done" ref={done} tabIndex={-1} role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-md py-10 text-center outline-none">
              <svg viewBox="0 0 52 52" className="mx-auto size-24" aria-hidden>
                <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#0f8f8c" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                <motion.path d="M15 27l7 7 15-16" fill="none" stroke="#0f8f8c" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.45 }} />
              </svg>
              <h3 className="display mt-6 text-4xl">{isDemo ? 'Демо хүсэлт амжилттай' : 'Хүсэлт илгээгдлээ'}</h3>
              <p className="mt-4 leading-relaxed text-ocean/75">
                {isDemo ? <><strong>Энэ бол туршилтын горим: таны мэдээлэл компани руу илгээгдээгүй, хаана ч хадгалагдаагүй.</strong> Бодит захиалга өгөх бол доорх дугаарт залгана уу.</> : 'Баярлалаа. Манай ажилтан тантай холбогдоно.'}
              </p>
              <dl className="mt-6 bg-sand p-5 text-left text-sm">
                {[['Чиглэл', v.destination], ['Аялагч', `${v.lastName} ${v.firstName}`], ['Том хүн / хүүхэд', `${v.adults} / ${v.children}`], ['Огноо', v.date]].map(([k, x]) => <div key={k} className="flex justify-between gap-4 py-1"><dt className="text-ocean/60">{k}</dt><dd className="text-right font-semibold">{x}</dd></div>)}
              </dl>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={tel(company.phones[0])} className="btn bg-ocean text-white">{company.phones[0]} залгах</a>
                <button onClick={() => { setV(blank); setStatus('idle') }} className="btn border border-ocean/30">Шинэ хүсэлт</button>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" ref={form} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2" aria-busy={status === 'loading'}>
              {isDemo && <p className="border-l-4 border-sunset bg-sand/70 p-4 text-sm sm:col-span-2"><strong>Демо маягт.</strong> Мэдээлэл компани руу илгээгдэхгүй, хадгалагдахгүй.</p>}
              <Field id="destination" label="Аялах чиглэл *" error={errors.destination} wide>
                <select {...props('destination')}>
                  <option value="">Сонгоно уу</option>
                  <optgroup label="Аяллууд">{destinations.map((d) => <option key={d.slug}>{d.name}</option>)}</optgroup>
                  <optgroup label="Улирлын чиглэл">{seasonal.map((s) => <option key={s.name}>{s.name}</option>)}</optgroup>
                </select>
              </Field>
              <Field id="lastName" label="Аялагчийн овог *" error={errors.lastName}><input {...props('lastName')} autoComplete="family-name" /></Field>
              <Field id="firstName" label="Аялагчийн нэр *" error={errors.firstName}><input {...props('firstName')} autoComplete="given-name" /></Field>
              <Field id="phone" label="Утасны дугаар *" error={errors.phone}><input {...props('phone')} type="tel" autoComplete="tel" /></Field>
              <Field id="email" label="И-мэйл *" error={errors.email}><input {...props('email')} type="email" autoComplete="email" /></Field>
              <Field id="adults" label="Том хүний тоо *" error={errors.adults}><input {...num('adults')} min={1} max={50} /></Field>
              <Field id="children" label="Хүүхдийн тоо" error={errors.children}><input {...num('children')} min={0} max={30} /></Field>
              <Field id="date" label="Төлөвлөж буй аяллын огноо *" error={errors.date} wide><input {...props('date')} type="date" min={today()} /></Field>
              <Field id="note" label="Нэмэлт хүсэлт" wide><textarea {...props('note')} rows={3} maxLength={1000} /></Field>
              {status === 'failed' && <p role="alert" className="text-sm text-[#b3261e] sm:col-span-2">Илгээж чадсангүй. Дахин оролдох эсвэл утсаар холбогдоно уу.</p>}
              <button type="submit" disabled={status === 'loading'} className="btn bg-ocean text-white hover:bg-lagoon sm:col-span-2">
                {status === 'loading' ? <><span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Боловсруулж байна…</> : isDemo ? 'Хүсэлт туршиж илгээх' : 'Захиалгын хүсэлт илгээх'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
