import type { Destination } from '../data/destinations'

export type TypeFilter = 'all' | 'abroad' | 'air' | 'land' | 'domestic'
export type DurationFilter = 'any' | 'short' | 'mid' | 'long'
export interface Query { slug: string; type: TypeFilter; travelers: number; duration: DurationFilter }
export const emptyQuery: Query = { slug: '', type: 'all', travelers: 2, duration: 'any' }

const ranges = { short: [1, 5], mid: [6, 7], long: [8, 99] } as const

export function search(list: Destination[], q: Query) {
  return list.filter((d) => {
    if (q.slug && d.slug !== q.slug) return false
    if (q.type === 'abroad' && d.category === 'domestic') return false
    const landOption = q.type === 'land' && d.slug === 'manzhouli' // газрын унааны сонголттой
    if (q.type !== 'all' && q.type !== 'abroad' && d.category !== q.type && !landOption) return false
    if (q.duration !== 'any') {
      if (!d.days) return false // хугацаа нь тодорхойгүй аяллыг хугацаагаар шүүхэд харуулахгүй
      const [lo, hi] = ranges[q.duration]
      return d.days[0] <= hi && d.days[1] >= lo
    }
    return true
  })
}
