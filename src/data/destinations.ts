import type { PhotoKey } from './images'

export type Category = 'air' | 'land' | 'domestic'
export interface Destination {
  slug: string; name: string; country: string; category: Category
  duration: string | null; days: [number, number] | null
  price: [number, number] | null; priceNotes?: string[]
  transport: string | null
  short: string; intro: string; highlights: string[]
  hotel?: string; info?: string[]; photos: PhotoKey[]
}

export const TBC = 'Тодруулна'

export const destinations: Destination[] = [
  { slug: 'bangkok-pattaya', name: 'Бангкок – Паттаяа', country: 'Тайланд', category: 'air', duration: '8 өдөр / 7 шөнө', days: [8, 8], price: [5500000, 5500000], transport: 'Шууд нислэг',
    short: 'Алтан сүм дуган, далайн эрэг, үзвэр цэнгээн нэг аялалд.', intro: 'Бангкокийн өнгөлөг амьдрал, Паттаяагийн далайн амралтыг хослуулсан аялал. 5 одтой буудалд байрлаж, далайн эрэг болон үзвэр үйлчилгээг сонирхоно.',
    highlights: ['5 одтой зочид буудал', 'Далайн эрэг', 'Үзвэр, цэнгээн'], hotel: '5 одтой зочид буудал', photos: ['bkk1', 'bkk2', 'bkk3', 'bkk4'] },
  { slug: 'hainan-sanya', name: 'Хайнань – Саньяа', country: 'Хятад', category: 'air', duration: '8–9 өдөр', days: [8, 9], price: [2990000, 4390000], transport: 'Шууд нислэг эсвэл газар + нислэг',
    short: 'Халуун орны арал, усан парк, байгалийн үзвэрүүд.', intro: 'Хятадын өмнөд арал Хайнаний Саньяа хотод далайн амралтаа танилцсан үзвэрүүдтэй хослуулаарай.',
    highlights: ['Атлантис усан парк', 'Шилэн гүүр', 'Сармагчны арал'], photos: ['han1', 'han2', 'han3', 'han4'] },
  { slug: 'bali', name: 'Бали', country: 'Индонез', category: 'air', duration: '7–8 өдөр', days: [7, 8], price: [4500000, 5800000], transport: 'Дамжин нислэг: Улаанбаатар – Шэньжэнь – Бали',
    short: 'Убуд, далайн эрэг, сүм хийд, тропикийн амар тайван.', intro: 'Бурхдын арал гэгддэг Балид соёл, байгаль, далайн амралт нэг дор.',
    highlights: ['Убуд', 'Далайн эрэг', 'Сүм хийд', 'Тропик амралт'], photos: ['bal1', 'bal2', 'bal3', 'bal4'] },
  { slug: 'phuket', name: 'Фукет', country: 'Тайланд', category: 'air', duration: '8 өдөр / 7 шөнө', days: [8, 8], price: [4800000, 5600000], transport: 'Шууд нислэг',
    short: 'Арлуудаар аялж, оюу өнгийн далайн эрэгт амарна.', intro: 'Андаманы тэнгисийн эрэг дээрх Фукетэд арлын аялал, далайн амралтыг мэдрээрэй.',
    highlights: ['Арлын аялал', 'Далайн эргийн амралт'], photos: ['phu1', 'phu2', 'phu3', 'phu4'] },
  { slug: 'shenzhen-hongkong', name: 'Шэньжэнь / Хонконг', country: 'Хятад', category: 'air', duration: '6–7 өдөр', days: [6, 7], price: [3500000, 4500000], transport: 'Шууд болон дамжин нислэг',
    short: 'Ирээдүйн хот, технологийн төвүүд, дэлгүүр хэсэлт.', intro: 'Орчин үеийн хоёр том хотын эрч хүчийг нэг аяллаар мэдэрнэ.',
    highlights: ['Хотын аялал', 'Технологийн төв', 'Шоппинг'], photos: ['szx1', 'szx2', 'szx3', 'szx4'] },
  { slug: 'manzhouli', name: 'Манжуур', country: 'Хятад', category: 'air', duration: '4 өдөр / 3 шөнө', days: [4, 4], price: [990000, 990000], priceNotes: ['Газрын унаагаар: 350,000₮'], transport: 'Шууд нислэг (газрын унааны сонголттой)',
    short: 'Дэлгүүр хэсэлт, орос-хятад соёлын өвөрмөц үзвэр.', intro: 'Орос, Хятадын соёл уулзсан хилийн хотод богино бөгөөд өнгөлөг аялал.',
    highlights: ['Шоппинг', 'Орос-хятад соёлын үзвэр'], photos: ['mzl1', 'mzl2', 'mzl3', 'mzl4'] },
  { slug: 'beijing-jining', name: 'Бээжин – Жининь', country: 'Хятад · Universal Studio', category: 'land', duration: '7–8 өдөр', days: [7, 8], price: [1490000, 1690000], transport: 'Газрын болон хурдны галт тэрэг',
    short: 'Universal Studio багтсан газрын аялал.', intro: 'Жининь, Бээжингээр дамжих газрын аялал. Хөтөлбөрт Universal Studio багтана.',
    highlights: ['Universal Studio', 'Бээжин хот', 'Жининь'], photos: ['bjs1', 'bjs2', 'bjs3', 'bjs4'] },
  { slug: 'hohhot-erenhot', name: 'Хөх хот – Жининь – Эрээн', country: 'Өвөр Монгол, Хятад', category: 'land', duration: '6–7 өдөр', days: [6, 7], price: [890000, 890000], priceNotes: ['12-оос доош насны хүүхэд: 790,000₮', '0–3 насны хүүхэд: үнэгүй'], transport: 'Газрын болон хурдны галт тэрэг',
    short: 'Рашаан амралтын чиглэлийн газрын аялал.', intro: 'Хөх хот, Жининь, Эрээнийг холбосон рашаан амралтын чиглэл.',
    highlights: ['Рашаан амралт', 'Хөх хот', 'Эрээн'], photos: ['hoh1', 'hoh2', 'hoh3', 'hoh4'] },
  { slug: 'ulan-ude-baikal', name: 'Улаан-Үд – Байгаль нуур', country: 'ОХУ', category: 'land', duration: null, days: null, price: null, transport: null,
    short: 'Дэлхийн хамгийн гүн нуурын эрэгт хүргэх аялал.', intro: 'Улирлын хуваарийн дагуу зохион байгуулагддаг ОХУ-ын чиглэл.',
    highlights: ['Улаан-Үд хот', 'Байгаль нуур'], info: ['Улирлын хуваарийн дагуу зохион байгуулна.'], photos: ['bai1', 'bai2', 'bai3', 'bai4'] },
  { slug: 'shiliin-gol', name: 'Шилийн гол', country: 'Өвөр Монгол, Хятад', category: 'land', duration: null, days: null, price: null, transport: null,
    short: 'Уудам тал нутаг руу чиглэсэн улирлын аялал.', intro: 'Улирлын хуваарийн дагуу зохион байгуулагддаг Өвөр Монголын чиглэл.',
    highlights: ['Тал нутгийн байгаль', 'Өвөр Монгол'], info: ['Улирлын хуваарийн дагуу зохион байгуулна.'], photos: ['xil1', 'xil2', 'xil3'] },
  { slug: 'mongolia', name: 'Говь · Хангай · Хөвсгөл', country: 'Монгол', category: 'domestic', duration: null, days: null, price: null, transport: null,
    short: 'Эх орныхоо говь, уулс, нуурыг нээх дотоод аялал.', intro: 'Улирлын хуваарийн дагуу Говь, Хангай, Хөвсгөл чиглэлд зохион байгуулагддаг дотоод аялал.',
    highlights: ['Говь', 'Хангай', 'Хөвсгөл'], info: ['Улирлын хуваарийн дагуу зохион байгуулна.'], photos: ['mn1', 'mn2', 'mn3', 'mn4'] },
]

export const seasonal: { name: string; photo: PhotoKey }[] = [
  { name: 'Япон', photo: 'jp' }, { name: 'Өмнөд Солонгос', photo: 'kr' }, { name: 'Вьетнам', photo: 'vn' }, { name: 'Дубай', photo: 'ae' },
]

export const categoryLabel: Record<Category, string> = { air: 'Нислэгтэй гадаад аялал', land: 'Газар, галт тэрэгний аялал', domestic: 'Дотоод аялал' }

export const money = (n: number) => `${n.toLocaleString('en-US')}₮`
export const priceText = (d: Destination) =>
  !d.price ? 'Үнэ тодруулна' : d.price[0] === d.price[1] ? money(d.price[0]) : `${money(d.price[0])} – ${money(d.price[1])}`
