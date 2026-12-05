export interface BookingRequest {
  destination: string; lastName: string; firstName: string; phone: string; email: string
  adults: number; children: number; date: string; note: string
}
export type Errors = Partial<Record<keyof BookingRequest, string>>

export function today() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function validate(v: BookingRequest): Errors {
  const e: Errors = {}
  const name = /^[\p{L}][\p{L}\s.'-]*$/u
  if (!v.destination) e.destination = 'Аялах чиглэлээ сонгоно уу.'
  if (!name.test(v.lastName.trim())) e.lastName = 'Овгоо үсгээр оруулна уу.'
  if (!name.test(v.firstName.trim())) e.firstName = 'Нэрээ үсгээр оруулна уу.'
  if (!/^(\+?976)?\d{8}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = '8 оронтой утасны дугаар оруулна уу.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'И-мэйл хаягаа зөв оруулна уу.'
  if (!Number.isInteger(v.adults) || v.adults < 1 || v.adults > 50) e.adults = 'Том хүний тоо 1–50 байна.'
  if (!Number.isInteger(v.children) || v.children < 0 || v.children > 30) e.children = 'Хүүхдийн тоо 0–30 байна.'
  if (!v.date) e.date = 'Төлөвлөж буй огноогоо сонгоно уу.'
  else if (v.date < today()) e.date = 'Өнөөдрөөс хойших огноо сонгоно уу.'
  return e
}

/**
 * Backend холбох цэг.
 * .env файлд VITE_BOOKING_ENDPOINT=https://... гэж өгвөл хүсэлт POST-оор илгээгдэнэ.
 * Тохируулаагүй үед ДЕМО горим: ямар ч мэдээлэл илгээхгүй, хадгалахгүй.
 */
export const isDemo = !import.meta.env.VITE_BOOKING_ENDPOINT

export async function submitBooking(data: BookingRequest): Promise<void> {
  if (isDemo) {
    await new Promise((r) => setTimeout(r, 1400))
    return
  }
  const res = await fetch(import.meta.env.VITE_BOOKING_ENDPOINT as string, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}
