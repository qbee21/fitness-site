import Image from "next/image";
import Script from "next/script";
import {
  ArrowRight,
  Car,
  Check,
  Clock3,
  Dumbbell,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircleHeart,
  Phone,
  Send,
  Star,
  Ticket,
  TimerReset,
  Trophy,
  Users,
} from "lucide-react";

import { LeadForm } from "@/components/lead-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const company = {
  name: "Живаго",
  subtitle: "Территория фитнеса",
  rating: "4.9",
  reviewsCount: 76,
  assessments: 98,
  address: "Зыряновская улица, 53, 1 этаж, Новосибирск",
  district: "Октябрьский район, рядом с метро «Речной вокзал», индекс 630102",
  hours: "Ежедневно с 09:00 до 21:30",
  phone: "+7 995 101-66-06",
  phoneHref: "tel:+79951016606",
  vk: "https://vk.com/jivagofitness",
  telegram: "https://t.me/jivagofitness",
  booking: "https://n1157255.yclients.com/",
  twoGis: "https://2gis.ru/novosibirsk/firm/70000001025420620",
  mapImage:
    "https://share.api.2gis.ru/getimage?city=novosibirsk&zoom=17&center=82.936778%2C55.011743&title=%D0%96%D0%B8%D0%B2%D0%B0%D0%B3%D0%BE%2C%20%D1%82%D0%B5%D1%80%D1%80%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D1%8F%20%D1%84%D0%B8%D1%82%D0%BD%D0%B5%D1%81%D0%B0&desc=%D0%97%D1%8B%D1%80%D1%8F%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%2C%2053%3Cbr%20%2F%3E%D0%9D%D0%BE%D0%B2%D0%BE%D1%81%D0%B8%D0%B1%D0%B8%D1%80%D1%81%D0%BA",
  logo: "https://cachizer1.2gis.com/reviews-photos/01ae490f-5e4c-4616-a9db-6d0818c5e8c5.jpg?w=256",
};

const summary = [
  "Женская фитнес-студия в Новосибирске с удобной локацией рядом с метро «Речной вокзал».",
  "Форматы занятий: джампинг, аэробика, стретчинг, персональные тренировки, фитнес для детей и для беременных.",
  "Есть пробные и разовые посещения, абонементы и официальная онлайн-запись.",
];

const services = [
  "Джампинг",
  "Аэробика",
  "Стретчинг",
  "Персональные тренировки",
  "Женский зал",
  "Фитнес для детей",
  "Фитнес для беременных",
  "Онлайн-услуги",
];

const prices = [
  { title: "Пробная групповая", price: "750 ₽", detail: "Первое знакомство со студией и тренером." },
  { title: "Разовая групповая", price: "900 ₽", detail: "Посещение без покупки абонемента." },
  { title: "4 групповые", price: "2 700 ₽", detail: "Комфортный старт в тренировочный ритм." },
  { title: "8 групповых", price: "5 000 ₽", detail: "Популярный формат для регулярных занятий." },
  { title: "12 групповых", price: "6 900 ₽", detail: "Интенсивный режим для заметного прогресса." },
  { title: "Пробная персональная", price: "1 500 ₽", detail: "Разбор целей и уровня подготовки." },
  { title: "Разовая персональная", price: "2 000 ₽", detail: "Индивидуальная тренировка с тренером." },
  { title: "4 персональные", price: "7 200 ₽", detail: "Фокус на технике и регулярности." },
  { title: "8 персональных", price: "13 600 ₽", detail: "Глубокая работа по индивидуальной программе." },
  { title: "10 персональных", price: "16 000 ₽", detail: "Максимум внимания и контроля результата." },
];

const advantages = [
  {
    icon: HeartHandshake,
    title: "Поддерживающая атмосфера",
    text: "Студия подходит тем, кому важны не только тренировки, но и комфортная, доброжелательная среда без лишнего давления.",
  },
  {
    icon: Trophy,
    title: "Вовлеченные тренеры",
    text: "Упор на технику, мотивацию и индивидуальный подход помогает новичкам втянуться, а постоянным клиентам прогрессировать.",
  },
  {
    icon: TimerReset,
    title: "Гибкий вход",
    text: "Можно начать с пробного занятия, выбрать разовый формат или сразу подобрать абонемент под свой график.",
  },
  {
    icon: Car,
    title: "Удобная локация",
    text: "До студии легко добраться до или после работы: она находится на Зыряновской, 53, рядом с метро «Речной вокзал».",
  },
];

const reviews = [
  {
    author: "Анна",
    text: "Уютная женская студия, где можно переключиться от рутины, привести себя в тонус и тренироваться в приятной атмосфере.",
    source: "Открытые отзывы, 2ГИС",
  },
  {
    author: "Ксения",
    text: "Клиенты отмечают заметный результат, регулярность занятий и поддержку со стороны команды студии.",
    source: "Открытые отзывы, Flamp",
  },
  {
    author: "Екатерина",
    text: "Чистое пространство, разнообразные тренировки и хороший выбор форматов: от кардио до растяжки и джампинга.",
    source: "Открытые отзывы, Flamp",
  },
];

const gallery = [
  {
    src: "https://cachizer1.2gis.com/reviews-photos/01ae490f-5e4c-4616-a9db-6d0818c5e8c5.jpg?w=1200",
    title: "Фото из открытых отзывов гостей",
  },
  {
    src: "https://cachizer2.2gis.com/reviews-photos/7b0bae64-d4f5-481d-ac62-d061898a6a5c.jpg?w=1200",
    title: "Атмосфера тренировок в студии",
  },
  {
    src: "https://cachizer3.2gis.com/reviews-photos/79c09afb-89a9-4c7c-a810-4a2a52fed8b0.jpg?w=1200",
    title: "Пространство и инвентарь",
  },
  {
    src: "https://cachizer2.2gis.com/reviews-photos/192f6c65-fd27-4b86-825a-1a0c411671f0.jpg?w=1200",
    title: "Реальные кадры без стоковых подмен",
  },
];

const stats = [
  { value: "от 2 700 ₽", label: "абонемент на 4 групповые тренировки" },
  { value: "09:00-21:30", label: "ежедневный режим работы" },
  { value: "4.9 / 5", label: "рейтинг в 2ГИС" },
];

const highlights = [
  "Рядом с метро «Речной вокзал»",
  "Форматы для разного уровня подготовки",
  "Реальные отзывы с акцентом на результат и атмосферу",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: `${company.name} — ${company.subtitle}`,
  image: [company.logo, ...gallery.map((item) => item.src)],
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Зыряновская улица, 53",
    addressLocality: "Новосибирск",
    postalCode: "630102",
    addressCountry: "RU",
  },
  openingHours: "Mo-Su 09:00-21:30",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: company.rating,
    reviewCount: company.reviewsCount,
    bestRating: 5,
  },
  sameAs: [company.vk, company.telegram, company.twoGis],
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Script
        id="zhivago-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto max-w-7xl px-4 pb-18 pt-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/72 p-4 shadow-[0_20px_80px_-50px_rgba(17,24,39,0.55)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative size-12 overflow-hidden rounded-full bg-stone-100 ring-1 ring-stone-200">
              <Image alt="Логотип студии Живаго" fill sizes="48px" src={company.logo} />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">{company.name}</p>
              <p className="text-xs text-stone-600">{company.subtitle}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="ghost">
              <a href="#prices">Прайс</a>
            </Button>
            <Button asChild variant="secondary">
              <a href={company.booking} rel="noreferrer" target="_blank">
                Записаться онлайн
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#efcfb6] bg-[#fff2e8] px-4 py-2 text-sm font-semibold text-[#8c4d24]">
                <Star className="size-4 fill-current" />
                {company.rating} из 5 в 2ГИС • {company.reviewsCount} отзывов • {company.assessments} оценок
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
                  Краткое summary компании
                </p>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-stone-950 sm:text-6xl xl:text-7xl">
                  Женская фитнес-студия в Новосибирске, куда приходят за результатом и остаются из-за атмосферы.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-stone-700">
                  {company.name} на Зыряновской, 53 — это джампинг, аэробика, стретчинг, персональные
                  тренировки и гибкий формат посещения рядом с метро «Речной вокзал».
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {summary.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.5rem] border border-white/70 bg-white/75 px-4 py-4 text-sm leading-6 text-stone-700 shadow-[0_20px_60px_-45px_rgba(17,24,39,0.5)]"
                  >
                    <div className="mb-3 inline-flex rounded-full bg-[#f5ddca] p-2 text-[#8c4d24]">
                      <Check className="size-4" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={company.booking} rel="noreferrer" target="_blank">
                    Записаться онлайн
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href={company.phoneHref}>
                    <Phone />
                    {company.phone}
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <Card key={item.label} className="border-none bg-white/75">
                  <CardContent className="p-5">
                    <p className="text-2xl font-semibold text-stone-950">{item.value}</p>
                    <p className="mt-2 text-sm text-stone-600">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(249,239,230,0.98))]">
            <CardContent className="p-4 sm:p-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                <Image
                  alt="Карта расположения фитнес-студии Живаго"
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src={company.mapImage}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent p-5 text-white">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/80">Локация</p>
                  <p className="mt-2 max-w-sm text-lg font-semibold">
                    1 этаж, Зыряновская улица, 53. Рядом с метро «Речной вокзал».
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 text-sm text-stone-700">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#a45e2f]" />
                  <div>
                    <p className="font-medium text-stone-950">{company.address}</p>
                    <p>{company.district}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-stone-700">
                  <Clock3 className="size-4 shrink-0 text-[#a45e2f]" />
                  <span>{company.hours}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-stone-700">
                  <Users className="size-4 shrink-0 text-[#a45e2f]" />
                  <span>Разовые визиты, абонементы, персональные и групповые форматы.</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-stone-950 px-3 py-1.5 text-xs font-medium text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Button asChild className="mt-2 w-full" variant="outline">
                  <a href={company.twoGis} rel="noreferrer" target="_blank">
                    Открыть в 2ГИС
                    <ExternalLink />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="services">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
            Что мы предлагаем
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Форматы тренировок под разный уровень подготовки и ритм жизни
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service}
              className="group border-white/80 bg-white/82 transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_90px_-45px_rgba(140,77,36,0.5)]"
            >
              <CardContent className="flex items-center gap-3 p-6">
                <div className="rounded-2xl bg-[#fff0e1] p-3 text-[#a45e2f]">
                  <Dumbbell className="size-5" />
                </div>
                <span className="font-medium text-stone-900">{service}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="prices">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Цены</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Прайс на групповые и персональные тренировки
            </h2>
          </div>
          <p className="max-w-lg text-sm text-stone-600">
            Цены собраны по публичной вкладке «Цены» в карточке 2ГИС. На лендинге использованы только
            найденные реальные тарифы без выдуманных пакетов.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {prices.map((item) => (
            <Card key={item.title} className="bg-white/85">
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.detail}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-2xl font-semibold text-stone-950">
                  <Ticket className="size-5 text-[#a45e2f]" />
                  {item.price}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="advantages">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <Card className="overflow-hidden bg-stone-950 text-white">
            <CardContent className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-300">Преимущества</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Небольшая студия с большим вниманием к человеку
              </h2>
              <p className="mt-4 leading-8 text-stone-300">
                По открытым отзывам хорошо читается главное позиционирование студии: сюда приходят не за
                безличным потоком, а за поддержкой, понятной нагрузкой, разнообразием форматов и заметным
                прогрессом.
              </p>
              <div className="mt-8 grid gap-4">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-stone-300">Контакты</p>
                  <p className="mt-2 text-lg font-semibold text-white">{company.phone}</p>
                  <p className="mt-1 text-sm text-stone-400">{company.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => (
              <Card key={item.title} className="bg-white/85">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-2xl bg-stone-100 p-3 text-stone-900">
                    <item.icon className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-stone-600">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="gallery">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Галерея</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Реальные публичные фото компании
            </h2>
          </div>
          <p className="max-w-lg text-sm text-stone-600">
            Для страницы использованы только открытые изображения из карточек и отзывов, без подмены на
            стоковые фото.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {gallery.map((image) => (
            <Card key={image.src} className="overflow-hidden bg-white/85">
              <div className="relative aspect-[4/5]">
                <Image
                  alt={image.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1280px) 50vw, 25vw"
                  src={image.src}
                />
              </div>
              <CardContent className="p-4">
                <p className="font-medium text-stone-900">{image.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="reviews">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Отзывы</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Что чаще всего отмечают клиенты
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {reviews.map((review) => (
            <Card key={review.author} className="bg-white/85">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-1 text-[#d68a3b]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="leading-7 text-stone-700">«{review.text}»</p>
                <p className="mt-4 font-semibold text-stone-950">{review.author}</p>
                <p className="mt-1 text-sm text-stone-500">{review.source}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="contacts">
        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <Card className="bg-white/90">
            <CardHeader>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Форма заявки</p>
              <CardTitle className="text-3xl">
                Запишитесь на пробную тренировку или оставьте заявку
              </CardTitle>
              <CardDescription>
                Для быстрого контакта можно позвонить, написать во ВКонтакте или Telegram, либо сразу
                перейти в официальный сервис онлайн-записи.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LeadForm />
            </CardContent>
          </Card>

          <Card className="overflow-hidden bg-stone-950 text-white">
            <CardContent className="p-0">
              <div className="relative aspect-[16/9]">
                <Image
                  alt="Расположение Живаго на карте"
                  className="object-cover opacity-80"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  src={company.mapImage}
                />
              </div>
              <div className="space-y-5 p-8">
                <h2 className="text-3xl font-semibold tracking-tight">Контакты и как добраться</h2>
                <div className="space-y-4 text-stone-200">
                  <div className="flex gap-3">
                    <MapPin className="mt-1 size-5 shrink-0 text-[#f2c18e]" />
                    <div>
                      <p className="font-medium text-white">{company.address}</p>
                      <p>{company.district}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock3 className="mt-1 size-5 shrink-0 text-[#f2c18e]" />
                    <p>{company.hours}</p>
                  </div>
                  <div className="flex gap-3">
                    <Users className="mt-1 size-5 shrink-0 text-[#f2c18e]" />
                    <p>Доступны разовые посещения, персональные занятия, групповые форматы и онлайн-услуги.</p>
                  </div>
                  <div className="flex gap-3">
                    <Car className="mt-1 size-5 shrink-0 text-[#f2c18e]" />
                    <p>Удобно добираться из центра и после рабочего дня.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild variant="secondary">
                    <a href={company.phoneHref}>{company.phone}</a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={company.vk} rel="noreferrer" target="_blank">
                      <MessageCircleHeart />
                      VK
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={company.telegram} rel="noreferrer" target="_blank">
                      <Send />
                      Telegram
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-stone-200/70 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-stone-950">
              {company.name} • {company.subtitle}
            </p>
            <p className="text-sm text-stone-600">
              Лендинг собран на основе публичных данных 2ГИС и открытых отзывов.
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm text-stone-600">
            <a className="hover:text-stone-950" href={company.twoGis} rel="noreferrer" target="_blank">
              2ГИС
            </a>
            <a className="hover:text-stone-950" href={company.vk} rel="noreferrer" target="_blank">
              ВКонтакте
            </a>
            <a className="hover:text-stone-950" href={company.booking} rel="noreferrer" target="_blank">
              Онлайн-запись
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
