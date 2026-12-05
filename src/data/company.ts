export const company = {
  legal: '“ХӨГЖИЛТЭЙ АЯЛАЛ” ХХК',
  since: 2014,
  phones: ['8000-2828', '9547-9977', '9940-7724'],
  address: 'Улаанбаатар хот, Баянзүрх дүүрэг, Кёкүшю цамхаг (Kyokushu Tower), 9 давхар, 909 тоот.',
  facebook: 'https://www.facebook.com/hugjiltei.aylal',
  facebookLabel: 'facebook.com/hugjiltei.aylal',
  map: 'https://www.google.com/maps/search/?api=1&query=Kyokushu+Tower+Ulaanbaatar',
}
export const tel = (p: string) => `tel:+976${p.replace('-', '')}`
export const nav = [
  { label: 'Нүүр', href: '#home' },
  { label: 'Аяллын чиглэл', href: '#destinations', filter: 'all' as const },
  { label: 'Гадаад аялал', href: '#destinations', filter: 'abroad' as const },
  { label: 'Дотоод аялал', href: '#destinations', filter: 'domestic' as const },
  { label: 'Бидний тухай', href: '#about' },
  { label: 'Холбоо барих', href: '#contact' },
]
