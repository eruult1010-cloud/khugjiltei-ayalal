// Зургийн нэгдсэн бүртгэл. Бүх зураг эндээс удирдагдана.
// `npm run images` ажиллуулбал public/images/ руу татаж авна (README-г үзнэ үү).
export interface Photo { id: string; src: string; alt: string; credit: string; source: string; license: string }

const u = (key: string, id: string, alt: string, by: string): Photo => ({
  id: key, alt, credit: by, license: 'Unsplash License',
  src: `https://images.unsplash.com/photo-${id}`, source: `https://images.unsplash.com/photo-${id}`,
})
const w = (key: string, file: string, alt: string, by: string, license: string): Photo => ({
  id: key, alt, credit: by, license,
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
})

export const photos = {
  hero: u('hero', '1785301330818-c0336b420f66', 'Далайн эргийн халуун орны амралтын газар', 'Chris Grant'),
  about: u('about', '1753618282399-a2d823f8e823', 'Ногоон ой дундах далайн эргийн амралтын газар', 'Bernd Dittrich'),
  booking: u('booking', '1506665531195-3566af2b4dfa', 'Алтан шаргал тэнгэр дор Пи Пи арлын булан', 'Evan Krause'),

  bkk1: u('bkk1', '1563492065599-3520f775eeed', 'Бангкокийн сүм дуган', 'Alejandro Cartagena'),
  bkk2: u('bkk2', '1613672803979-a6edfc5a179b', 'Чао Прая мөрний эрэг дэх Ват Арун сүм', 'Anantachai Saothong'),
  bkk3: u('bkk3', '1625793061481-8c36fdc131a4', 'Паттаяагийн эрэг дэх завинууд', 'Ryutaro Uozumi'),
  bkk4: u('bkk4', '1599851245208-c1e43c053710', 'Паттаяа хот далайгаас', 'Hadi Mazumder'),

  han1: u('han1', '1512383097433-0551456ad131', 'Саньяагийн далайн арал дээрх хөшөө', 'Denny Ryanto'),
  han2: u('han2', '1601820160212-b215773fe118', 'Цагаан элсэн эрэг дээрх ширээ сандал', 'Weichao Deng'),
  han3: u('han3', '1599929994747-f242cdd186c9', 'Цэнхэр тэнгэр дор далдуу мод', 'Weichao Deng'),
  han4: u('han4', '1601821253838-ab02d11c451e', 'Далайн хадан эрэг', 'Weichao Deng'),

  bal1: u('bal1', '1537996194471-e657df975ab4', 'Балигийн нуур дээрх олон давхар сүм', 'Aron Visuals'),
  bal2: u('bal2', '1518548419970-58e3b4079ab2', 'Нар жаргах үеийн Танах Лот сүм', 'Harry Kessell'),
  bal3: u('bal3', '1501179691627-eeaa65ea017c', 'Балигийн сүмийн хуваагдмал хаалга', 'Jeremy Bishop'),
  bal4: u('bal4', '1766854269605-bd06cb72217e', 'Далайн хадан нуман дээрх сүм', 'Ishaan Sen'),

  phu1: u('phu1', '1589394815804-964ed0be2eb5', 'Уулын бэлд далайд зогсох завинууд', 'Mike Swigunski'),
  phu2: u('phu2', '1601225612316-b4733315a717', 'Толгод дээрээс харагдах халуун орны эрэг', 'Bradley Prentice'),
  phu3: u('phu3', '1552465011-b4e21bf6e79a', 'Тайландын уламжлалт урт сүүлт завинууд', 'Sumit Chinchane'),
  phu4: u('phu4', '1579683670728-96c9abc7a088', 'Фукетийн ой, далайн эрэг агаараас', 'Bence Biczó'),

  szx1: u('szx1', '1759970729294-99c7eebeaf54', 'Нар жаргах үеийн Шэньжэнь хот', 'T Y'),
  szx2: u('szx2', '1620015092538-e33c665fc181', 'Хонконгийн Виктория боомт', 'Manson'),
  szx3: u('szx3', '1577871598838-a543ee47cd79', 'Хонконгийн боомт дахь улаан дарвуулт завь', 'Andres Garcia'),
  szx4: u('szx4', '1644068619275-0b3589c7af6e', 'Шэньжэнь хотын шөнийн дүр төрх', 'Weichao Deng'),

  mzl1: w('mzl1', 'Manzhouli view.jpg', 'Манжуур хот дээрээс', 'Alexander V. Solomin', 'CC BY-SA 3.0'),
  mzl2: w('mzl2', 'Manzhouli Gate 01.jpg', 'Манжуурын хилийн хаалга', 'leon li', 'CC BY-SA 2.0'),
  mzl3: w('mzl3', 'Г.Маньчжурия (Китай).JPG', 'Манжуур хотын төв', 'seleonov', 'CC BY-SA 3.0'),
  mzl4: w('mzl4', 'Manzhouli Matryoshka Doll Theme Hotel Interior 1.jpg', 'Манжуурын матрёшка сэдэвт зочид буудлын дотор тал', 'Wikimedia Commons-ийн хувь нэмэр оруулагч', 'CC BY-SA 4.0'),

  bjs1: u('bjs1', '1603120527222-33f28c2ce89e', 'Бээжингийн Хориотой хот агаараас', 'Weichao Deng'),
  bjs2: u('bjs2', '1539987225288-7d998989461e', 'Цагаан хэрэм', 'Johannes Plenio'),
  bjs3: u('bjs3', '1625195374697-0bf5cbc5c5f8', 'Нуурын эрэг дэх Бээжингийн уламжлалт барилга', 'Yilei (Jerry) Bao'),
  bjs4: u('bjs4', '1590301729964-23833732ee04', 'Бээжингийн улаан сүм', 'Peter Zhou'),

  hoh1: w('hoh1', 'Hohhot Dazhao temple drum tower.jpg', 'Хөх хотын Их Зуу хийдийн хэнгэргийн асар', 'Wikimedia Commons-ийн хувь нэмэр оруулагч', 'Эх хуудаснаас үзнэ үү'),
  hoh2: w('hoh2', 'Dazhao (Wuliang) Temple in Hohhot1.JPG', 'Хөх хотын Их Зуу хийд', '兜兜', 'Эх хуудаснаас үзнэ үү'),
  hoh3: w('hoh3', 'Dinosaur-statue-erenhot.jpg', 'Эрээн хотын үлэг гүрвэлийн хөшөө', 'Hanno Böck', 'CC0'),
  hoh4: w('hoh4', 'Da Zhao Temple in Hohhot3.JPG', 'Их Зуу хийдийн хашаа', '兜兜', 'Эх хуудаснаас үзнэ үү'),

  bai1: u('bai1', '1617835594990-7cd5a9b5d153', 'Байгаль нуурын хадан хошуу', 'Daria Gordova'),
  bai2: u('bai2', '1553785063-9e892a3f15b6', 'Байгаль нуур ба уулс', 'Sergey Pesterev'),
  bai3: u('bai3', '1791543313138-02114ad78e56', 'Улаан-Үд дэх хүрэл хөшөө', 'allrosees'),
  bai4: u('bai4', '1602256976419-c82585fe73a7', 'Өвлийн Байгаль нуурын мөс', 'Sergey Pesterev'),

  xil1: u('xil1', '1695197943218-be1bb14b6894', 'Тал нутаг дахь гэр', 'Charles MingZ'),
  xil2: u('xil2', '1695197974580-2070e758dce8', 'Гол урсах тал нутаг', 'Charles MingZ'),
  xil3: u('xil3', '1695197973620-63067991b468', 'Хашааны дэргэдэх морь', 'Charles MingZ'),

  mn1: u('mn1', '1664770427500-5c812c9038d4', 'Хөвсгөл нуур ба уулс', 'Sodo Sane'),
  mn2: u('mn2', '1571821807771-62cf66ac3f14', 'Говийн тэмээнүүд', 'Usukhbayar Gankhuyag'),
  mn3: u('mn3', '1639851769881-97e24e4c7fe1', 'Хөвсгөл нуурын ногоон эрэг', 'Gandosh Ganbaatar'),
  mn4: u('mn4', '1585150134433-38c6c7b96466', 'Говийн элсэн манхан', 'Victor He'),

  jp: u('jp', '1528164344705-47542687000d', 'Чүрэйто суварга ба Фүжи уул', 'Manuel Cosentino'),
  kr: u('kr', '1638964663550-e2123ac8900b', 'Сөүлийн Кёнбоккүн ордон', 'Daniel Bernard'),
  vn: u('vn', '1643029891412-92f9a81a8c16', 'Ха Лун булангийн шохойн чулуун арлууд', 'Marina Lobato'),
  ae: u('ae', '1512453979798-5ea266f8880c', 'Дубайн Бурж Халифа', 'David Rodrigo'),
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
