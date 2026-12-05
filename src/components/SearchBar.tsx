import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Calendar, Compass, MapPin, Search, Users } from 'lucide-react'
import { destinations } from '../data/destinations'
import type { Query } from '../lib/search'

function Cell({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 items-center gap-3 border-b border-ocean/10 px-5 py-4 focus-within:bg-sand/50 lg:border-r lg:border-b-0">
      <span aria-hidden className="text-lagoon">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.68rem] font-bold tracking-widest text-ocean/60 uppercase">{label}</span>
        {children}
      </span>
    </label>
  )
}
const control = 'mt-1 w-full cursor-pointer truncate bg-transparent text-[0.95rem] font-semibold'

export default function SearchBar({ query, onSearch }: { query: Query; onSearch: (q: Query) => void }) {
  const [q, setQ] = useState(query)
  const [busy, setBusy] = useState(false)
  useEffect(() => setQ(query), [query])

  const submit = (e: FormEvent) => {
    e.preventDefault(); setBusy(true)
    setTimeout(() => { setBusy(false); onSearch(q) }, 450)
  }

  return (
    <section id="search" aria-label="Аялал хайх" className="wrap relative z-10 -mt-20">
      <form onSubmit={submit} className="grid bg-white shadow-2xl shadow-ocean/20 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_.9fr_1fr_auto]">
        <Cell icon={<MapPin size={20} />} label="Очих чиглэл">
          <select className={control} value={q.slug} onChange={(e) => setQ({ ...q, slug: e.target.value })}>
            <option value="">Бүх чиглэл</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        </Cell>
        <Cell icon={<Compass size={20} />} label="Аяллын төрөл">
          <select className={control} value={q.type} onChange={(e) => setQ({ ...q, type: e.target.value as Query['type'] })}>
            <option value="all">Бүх төрөл</option>
            <option value="abroad">Гадаад аялал (бүгд)</option>
            <option value="air">Нислэгтэй гадаад</option>
            <option value="land">Газар, галт тэрэг</option>
            <option value="domestic">Дотоод аялал</option>
          </select>
        </Cell>
        <Cell icon={<Users size={20} />} label="Аялагчдын тоо">
          <select className={control} value={q.travelers} onChange={(e) => setQ({ ...q, travelers: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((n) => <option key={n} value={n}>{n} хүн</option>)}
          </select>
        </Cell>
        <Cell icon={<Calendar size={20} />} label="Аялах хугацаа">
          <select className={control} value={q.duration} onChange={(e) => setQ({ ...q, duration: e.target.value as Query['duration'] })}>
            <option value="any">Хамаагүй</option>
            <option value="short">5 хүртэл өдөр</option>
            <option value="mid">6–7 өдөр</option>
            <option value="long">8 ба түүнээс дээш</option>
          </select>
        </Cell>
        <button type="submit" disabled={busy} className="btn min-h-16 rounded-none bg-ocean px-8 text-white hover:translate-y-0 hover:bg-lagoon sm:col-span-2 lg:col-span-1">
          {busy ? <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Search size={18} />} Аялал хайх
        </button>
      </form>
    </section>
  )
}
