export { ArrowRight, Bed, Binoculars, CalendarCheck, CreditCard, FileCheck, Globe2, Languages, MapPin, Phone, Plane, ShieldCheck, Smartphone, Sunset, Utensils, Wallet } from 'lucide-react'

// Lucide брэндийн дүрс агуулдаггүй тул Facebook-д зориулсан энгийн тэмдэгт.
export function Facebook({ size = 18 }: { size?: number }) {
  return <span aria-hidden style={{ width: size, height: size, fontSize: size * 0.85 }} className="inline-grid place-items-center rounded-full border border-current leading-none font-bold">f</span>
}
