import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import trendyolScreen from "@/assets/trendyol-screen.jpg";
import gravityHubLogo from "@/assets/gravityhub-logo.png";
import caseKeyboard from "@/assets/case-keyboard-v2.jpg";
import caseHeadphones from "@/assets/case-headphones-v2.png";
import caseKeyboardMouse from "@/assets/case-keyboard-mouse-v2.jpg";
import teamNatasha from "@/assets/team-natasha.jpg";
import teamKseniya from "@/assets/team-kseniya.png";
import teamOlga from "@/assets/team-olga.png";
import teamDemir from "@/assets/team-demir.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  Clock,
  PackageX,
  FileWarning,
  Languages,
  Search,
  Container,
  Sparkles,
  Check,
  X,
  Building2,
  ShieldCheck,
  Coins,
  FileText,
  Star,
  Calculator,
  User,
  Menu,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const problems = [
  { icon: PackageX, title: "Работа с импортом и таможней", text: "Необходимо выстроить взаимодействие с брокерами, логистикой и импортными процедурами внутри Турции." },
  { icon: FileWarning, title: "Модерация и требования маркетплейсов", text: "Ошибки в карточках, документах или сертификации могут приводить к ограничениям и остановке продаж." },
  { icon: Languages, title: "Коммуникация и поддержка", text: "Для полноценной работы требуется взаимодействие с клиентами и поддержкой маркетплейсов на турецком языке." },
  { icon: Clock, title: "Юридическая и операционная инфраструктура", text: "Открытие компании, бухгалтерия, банковские счета и операционные процессы требуют времени и локальной команды." },
];

const compare = [
  { row: "Юрлицо в Турции", own: "4–6 месяцев, от 5 000€ (регистрация компании, бухгалтерия, налоги, открытие счёта)", us: "Не требуется — работаем через нашу инфраструктуру" },
  { row: "Растаможка первой партии", own: "Поиск брокеров, импортёра и риски простоев", us: "Под ключ через наш import-ID" },
  { row: "Склад и фулфилмент", own: "Аренда склада от 5 000€ + персонал и операционные расходы", us: "Работаем через собственный склад и команду" },
  { row: "Аккаунт Trendyol", own: "Регистрация, модерация и риск штрафов", us: "Ведение и сопровождение с первого дня" },
  { row: "Поддержка покупателей", own: "Найм турецкой команды и работа с возвратами", us: "Турецкая команда в штате" },
  { row: "До первых продаж", own: "6–9 месяцев на выстраивание процессов", us: "Запуск от 30 дней" },
];

const cases = [
  { city: "TRENDYOL", niche: "Аксессуары", metric: "17 → 980+", romi: "продаж за 6 месяцев", note: "13 SKU → 51 SKU", quote: "• Октябрь — запуск магазина и первые продажи\n• Декабрь — рост продаж более чем в 25 раз к старту\n• Апрель–май — выход на стабильный операционный объём\n\n«Рост продаж происходил за счёт масштабирования ассортимента и системной работы с маркетплейсом.»", author: "", image: caseKeyboard },
   { city: "TRENDYOL", niche: "Клавиатуры", metric: "ТОП-3 продаж в Турции", romi: "через 3 месяца", note: "Некоторые товары магазина входили в число самых продаваемых товаров категории на территории Турции.", quote: "• Попадание в TOP-3 категории\n• Работа в высококонкурентной нише\n• Органический рост через рейтинг и отзывы", author: "", image: caseHeadphones },
  { city: "TRENDYOL", niche: "НАУШНИКИ", metric: "980–1000+", romi: "продаж в месяц", note: "После этапа активного масштабирования проект вышел на стабильный операционный уровень.", quote: "• Построена система продаж\n• Сформирована структура ассортимента\n• Настроены процессы логистики и поддержки\n\n«Основная задача после масштабирования — удержание стабильных продаж и развитие ассортимента.»", author: "", image: caseKeyboardMouse },
];

const tiers = [
  {
    name: "Тест‑драйв",
    tagline: "Для тех, кто хочет протестировать рынок Турции с минимальными рисками.",
    price: "от 600€",
    payback: "",
    cta: "Запустить тест",
    items: [
      "Аналитика категории и конкурентов",
      "Проверка спроса и потенциала ниши",
      "Консультации по запуску и структуре продаж",
    ],
    disclaimer: "Логистика, реклама, брокерские услуги и закупка товара оплачиваются отдельно.",
    featured: false,
  },
  {
    name: "Рост",
    tagline: "Для системного выхода на турецкие маркетплейсы и масштабирования продаж.",
    price: "от 3900€ / мес",
    payback: "",
    cta: "Начать масштабирование",
    items: [
      "Всё из тарифа «Тест‑драйв»",
      "Аналитика и размещение 10 SKU",
      "Полное ведение аккаунта Trendyol",
      "Работа через наш склад и команду",
      "Настройка внутренней рекламы и продвижения",
      "Работа с отзывами, возвратами и поддержкой клиентов",
      "Еженедельная отчётность по продажам",
    ],
    disclaimer: "Рекламный бюджет, логистика и брокерские услуги оплачиваются отдельно.",
    featured: true,
    badge: "Популярный выбор",
  },
  {
    name: "Экспансия",
    tagline: "Полное сопровождение и агрессивное масштабирование бренда в Турции.",
    price: "Индивидуальный расчёт",
    payback: "Для проектов с большими объёмами и задачами масштабирования.",
    cta: "Обсудить проект",
    items: [
      "Всё из тарифа «Рост»",
      "Масштабирование на маркетплейсы Hepsiburada и Pazarama",
      "Возможность микроэкпорта в другие страны (Азербайджан, некоторые страны Персидского залива)",
      "Построение локального бренда в Турции",
      "Внешний маркетинг: подключение блогеров, таргетированная реклама",
      "Помощь с сертификацией сложных категорий",
      "Индивидуальная стратегия роста",
      "Персональный менеджер",
    ],
    featured: false,
  },
];

const timeline = [
  { day: "День 1–7", title: "Аналитика", text: "Изучаем нишу, оцениваем перспективы проекта. Считаем юнит-экономику, формируем стратегию запуска. Обсуждаем условия и заключаем договор.", icon: Search },
  { day: "День 8–20", title: "Технический импорт", text: "Растаможка на наше юрлицо, логистика до склада, маркировка товара, доработка упаковки и перевод на турецкий язык.", icon: Container },
  { day: "День 21–30", title: "Первая продажа на Trendyol", text: "Оформление карточек товара на маркетплейсе, запуск рекламы = первые лиры на счёте.", icon: Sparkles },
];

const team = [
  { name: "Демир Эльмас", role: "Учредитель, операционный партнёр в Турции", bio: "Гражданин Турции, знает рынок изнутри. Обеспечивает всю операционную цепочку на территории страны: таможенное оформление, технический импорт, склад, запуск и ведение магазинов. Работает с проверенными локальными партнёрами.", photo: teamDemir },
  { name: "Наталья Отц", role: "Директор по развитию · Москва", bio: "Работает с производителями и экспортёрами в России. Отвечает за привлечение клиентов и стратегическое партнёрство. Первая точка контакта для компаний, которые хотят выйти на турецкий рынок.", photo: teamNatasha },
  { name: "Ксения Ребел", role: "Директор по маркетингу · Стамбул", bio: "Отвечает за то, как бренд клиента выглядит и воспринимается на турецком рынке. Разрабатывает позиционирование, управляет контентом и цифровой инфраструктурой проекта. Строит маркетинговую систему от лендинга до рекламных кампаний.", photo: teamKseniya },
  { name: "Ольга Петрова", role: "Специалист по маркетплейсам", bio: "Отвечает за практическую работу с товаром на площадке: создание и оптимизация карточек, SEO под алгоритмы Trendyol, визуальный контент и настройка внутренней рекламы. Обеспечивает видимость товара и стабильный рост продаж.", photo: teamOlga },
];

const faq = [
  { q: "Нужно ли мне открывать компанию в Турции", a: "Нет. Мы — технический импортёр: товар въезжает на наше турецкое юрлицо, аккаунт Trendyol / Hepsiburada тоже наш. Вы остаётесь владельцем бренда, мы — операционным фронтом" },
  { q: "Кому принадлежит бренд и аккаунт на маркетплейсе", a: "Бренд — ваш, торговая марка регистрируется на вас. Аккаунт ведётся под нашим юрлицом — это требование турецкого законодательства для импортёров. По итогам цикла мы передаём управление при желании клиента" },
  { q: "Как и в какой валюте я получаю выручку", a: "Выручка с маркетплейса поступает к нам, мы вычитаем согласованные расходы и переводим вам в рублях или евро по итогам каждого расчётного цикла. Все операции прозрачны и документированы" },
  { q: "Сколько занимает запуск", a: "При готовом товаре и документах — 30 дней до первой продажи на Trendyol. Сложные категории (косметика, детские товары) — 45–60 дней за счёт сертификации" },
  { q: "Что если товар не пойдёт", a: "На первичной бесплатной консультации до выбора тарифа мы даем оценку, есть ли перспективы для продаж вашего товара в Турции." },
  { q: "Какие категории вы не берёте", a: "Не работаем с алкоголем, табаком, медикаментами и категориями под особым лицензированием. По остальному — обсуждаем, в т.ч. сложные кейсы с сертификацией" },
  
  { q: "Можно ли начать с консультации", a: "Да. Заполните форму — в течение 24 часов свяжемся с вами и обсудим все детали. Без предоплаты." },
  { q: "Кто несёт ответственность, если аккаунт заблокируют", a: "Аккаунт ведём мы, KPI по рейтингу и compliance — наша зона ответственности. Если блокировка по нашей вине (ошибки оформления, документов, диспутов) — восстанавливаем за свой счёт. Если из‑за качества товара или жалоб — вместе разбираем кейс и помогаем устранить" },
  { q: "Что с возвратами и спорами с покупателями", a: "Возвраты идут на наш склад в Турции, мы принимаем, проверяем и оформляем по правилам Trendyol. Споры закрываем сами на турецком — это включено в тариф «Рост». Вы получаете финальный отчёт по итогам месяца" },
  { q: "Какой ROMI можно ожидать в первые 3 месяца", a: "Реалистичный ориентир — ROMI 1.8–2.5× к 3‑му месяцу при адекватной нише и юнит‑экономике. В первый месяц обычно выход в ноль за счёт стартовых затрат, со 2‑го — стабильный рост. Гарантий не даём, но юнит‑экономику считаем заранее, чтобы не запускать заведомо убыточные сценарии" },
];

const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycby9om4V3BmY5Gmba4cqDX0le4q_eLMwpgHXZ7_9Qu2vTX6Umzr-jGYrdyuSeQB0MAg/exec";

function Index() {
  const [form, setForm] = useState({ name: "", company: "", category: "", turnover: "", contact: "", channel: "Telegram" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setStatus("loading");
    try {
      if (WEBHOOK_URL) {
        await fetch(WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, source: "marketplace-turkey", ts: new Date().toISOString() }),
        });
      }
      setStatus("ok");
      setForm({ name: "", company: "", category: "", turnover: "", contact: "", channel: "Telegram" });
      setConsent(false);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center" aria-label="GravityHub Türkiye">
            <img src={gravityHubLogo} alt="GravityHub Türkiye" className="h-16 md:h-20 w-auto" />
          </a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#solution" className="hover:text-foreground">Решение</a>
            <a href="#cases" className="hover:text-foreground">Кейсы</a>
            <a href="#team" className="hover:text-foreground">Команда</a>
            <a href="#pricing" className="hover:text-foreground">Тарифы</a>
            <Link to="/blog" className="hover:text-foreground">Блог</Link>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
            <a href="#contact" className="hover:text-foreground">Контакты</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden sm:inline-flex">
                <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Расчёт за 24 часа
                </Button>
            </a>
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button size="icon" variant="ghost" className="md:hidden" aria-label="Меню">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-card/95 backdrop-blur-xl">
                <nav className="mt-8 flex flex-col gap-1 text-base">
                  {[
                    { href: "#solution", label: "Решение" },
                    { href: "#cases", label: "Кейсы" },
                    { href: "#team", label: "Команда" },
                    { href: "#pricing", label: "Тарифы" },
                    { href: "#faq", label: "FAQ" },
                    { href: "#contact", label: "Контакты" },
                  ].map((l) => (
                    <a key={l.href} href={l.href} onClick={() => setMobileNavOpen(false)} className="rounded-lg px-3 py-2.5 text-foreground/90 hover:bg-card">{l.label}</a>
                  ))}
                  <Link to="/blog" onClick={() => setMobileNavOpen(false)} className="rounded-lg px-3 py-2.5 text-foreground/90 hover:bg-card">Блог</Link>
                  <a href="#contact" onClick={() => setMobileNavOpen(false)} className="mt-3">
                    <Button className="w-full rounded-full">Расчёт за 24 часа</Button>
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px]"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 0%, oklch(0.77 0.13 85 / 0.22), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-28 text-center md:pt-32 md:pb-36">
          <div className="mb-7 inline-flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-border bg-card/50 px-4 py-2 backdrop-blur">
            <span className="font-semibold tracking-tight text-[13px] sm:text-sm text-white">
              trendyol
            </span>
            <span className="h-3 w-px bg-border" />
            <span className="font-semibold tracking-tight text-[13px] sm:text-sm" style={{ color: "oklch(0.82 0.15 85)" }}>
              hepsiburada
            </span>
            <span className="h-3 w-px bg-border" />
            <span className="font-semibold tracking-tight text-[13px] sm:text-sm text-white">
              pazarama
            </span>
          </div>
          <h1 className="text-balance break-words text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
            Запуск продаж на турецких маркетплейсах
            <br />
            <span className="bg-gradient-to-r from-primary via-primary to-[oklch(0.85_0.1_85)] bg-clip-text text-transparent">
              без регистрации юридического лица
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Технический импортер для брендов из СНГ: аналитика, импорт, склад и сопровождение продаж на маркетплейсах Турции.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-base font-medium text-foreground md:text-lg">
            Старт проекта — от 3 900€
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#contact">
              <Button size="lg" className="h-12 rounded-full bg-primary px-7 text-base font-medium text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.77_0.13_85/0.6)] hover:bg-primary/90">
                Получить расчёт за 24 часа
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </a>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-6 border-t border-border/60 pt-10 text-left sm:grid-cols-3">
            {[
              {
                t: "Без открытия компании в Турции",
                d: "Работа через инфраструктуру GravityHub без необходимости регистрации юрлица.",
              },
              {
                t: "Быстрый запуск ",
                d: "Запуск магазина и первые продажи без выстраивания инфраструктуры с нуля.",
              },
              {
                t: "Масштабирование продаж",
                d: "Помогаем выстраивать устойчивое присутствие бренда на турецких маркетплейсах.",
              },
            ].map((s) => (
              <div key={s.t}>
                <div className="font-display text-lg font-semibold tracking-tight text-foreground md:text-xl">{s.t}</div>
                <div className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section id="problems" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <blockquote className="mx-auto mb-20 max-w-4xl border-l-4 border-primary pl-6 text-2xl font-medium italic leading-tight text-foreground md:mb-28 md:text-3xl">
            «Единственный калькулятор полочной цены для поставщика из СНГ, который учитывает полную цепочку: производство → таможня → склад Trendyol»
          </blockquote>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Что приходится выстраивать
              <br className="hidden md:block" /> при самостоятельном запуске
            </h2>
          </div>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-3xl border border-border bg-card/60 p-7 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-primary/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution + Infrastructure */}
      <section id="solution" className="pt-8 pb-28 md:pt-12 md:pb-36">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Инфраструктура</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
                Работа через технического импортёра
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Вам не нужно открывать компанию в Турции, переезжать, искать склад, сотрудников и выстраивать процессы с нуля. Мы берём на себя операционную инфраструктуру, а вы сохраняете контроль над брендом, товаром и выручкой.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                {[
                  { icon: Building2, text: "Без турецкого юрлица — работаем через нашу инфраструктуру" },
                  { icon: ShieldCheck, text: "Собственный склад, менеджеры и команда поддержки в Турции" },
                  { icon: Coins, text: "Прозрачная отчётность и сопровождение на каждом этапе" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-foreground/90">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Comparison table */}
            <div className="rounded-3xl border border-border bg-card/50 p-2 backdrop-blur-xl">
              <div className="hidden grid-cols-[1.1fr_1fr_1fr] border-b border-border/60 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground md:grid">
                <div></div>
                <div className="text-center">Сами</div>
                <div className="text-center text-primary">Через нас</div>
              </div>
              {compare.map((c, i) => (
                <div key={c.row} className={`gap-3 px-4 py-4 text-sm md:grid md:grid-cols-[1.1fr_1fr_1fr] md:px-5 ${i % 2 ? "bg-background/20" : ""} rounded-xl`}>
                  <div className="font-medium text-foreground/90">{c.row}</div>
                  <div className="mt-2 flex items-start gap-2 text-muted-foreground md:mt-0">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground/40" />
                    <span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70 md:hidden">Сами: </span>
                      {c.own}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-start gap-2 text-foreground md:mt-0">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/80 md:hidden">Через нас: </span>
                      {c.us}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <blockquote className="mx-auto mt-24 max-w-4xl border-l-4 border-primary pl-6 text-2xl font-medium italic leading-tight text-foreground md:mt-32 md:text-3xl">
            «Мы не работаем с продуктами питания и текстилем. Остальные категории рассматриваем индивидуально.»
          </blockquote>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Кейсы</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Цифры, а не обещания
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Реальная динамика продаж на турецких маркетплейсах на примере действующего магазина аксессуаров.
            </p>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {cases.map((c) => (
              <div key={c.city + c.niche} className="rounded-3xl border border-border bg-card/60 p-8 backdrop-blur-xl">
                <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 bg-background">
                  <img
                    src={(c as { image?: string }).image ?? trendyolScreen}
                    alt="Карточка товара на Trendyol"
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <span>{c.city}</span>
                  <span className="text-primary">{c.niche}</span>
                </div>
                <div className="mt-6 font-display text-3xl font-semibold tracking-tight">{c.metric}</div>
                <div className="mt-2 text-sm font-medium text-primary">{c.romi}</div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
                <div className="mt-5 border-t border-border/60 pt-5">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">{c.quote}</p>
                  {c.author && <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{c.author}</div>}
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <h3 className="text-3xl font-bold tracking-tight md:text-5xl">
                От идеи до первого дохода
              </h3>
            </div>
            <div className="relative mt-14">
              <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
              <div className="grid items-stretch gap-6 md:grid-cols-3">
                {timeline.map(({ day, title, text, icon: Icon }, i) => (
                  <div key={title} className="relative h-full">
                    <div className="flex h-full flex-col rounded-3xl border border-border bg-card/60 p-8 backdrop-blur-xl">
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/30 shadow-[inset_0_1px_0_oklch(1_0_0/0.15)]">
                          <Icon className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{day}</div>
                          <div className="mt-1 text-xl font-semibold tracking-tight">{title}</div>
                        </div>
                      </div>
                      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                      <div className="mt-auto flex items-center justify-between pt-6 text-xs text-muted-foreground">
                        <span>Этап {i + 1} / 3</span>
                        <span className="font-mono">→</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Тарифы</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Три сценария — один импортёр
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              От тестовой партии до полноценного масштабирования. Стоимость зависит от категории товара, объёма и задач проекта.
            </p>
          </div>

          <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`relative flex flex-col rounded-[2rem] border bg-card/60 p-8 backdrop-blur-xl transition md:p-10 ${
                  t.featured
                    ? "border-primary/50 lg:-my-4 lg:scale-[1.04] shadow-[0_30px_80px_-30px_oklch(0.77_0.13_85/0.5),inset_0_1px_0_oklch(1_0_0/0.08)]"
                    : "border-border hover:border-primary/30"
                }`}
              >
                {t.featured && (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] opacity-90"
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.77 0.13 85 / 0.18), transparent 70%)",
                      }}
                    />
                    <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-xs font-semibold tracking-wide text-primary-foreground shadow-[0_8px_24px_-8px_oklch(0.77_0.13_85/0.7)]">
                      <Star className="h-3 w-3" /> {t.badge}
                    </div>
                  </>
                )}

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{t.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t.tagline}</p>
                </div>

                <div className="mt-7 border-y border-border/60 py-5">
                  <div className={`font-display text-3xl font-semibold tracking-tight md:text-4xl ${t.featured ? "text-primary" : "text-foreground"}`}>
                    {t.price}
                  </div>
                  {t.payback && <div className="mt-2 text-xs text-muted-foreground">{t.payback}</div>}
                </div>

                <ul className="mt-7 space-y-3.5 text-sm">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${t.featured ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary ring-1 ring-primary/30"}`}>
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-foreground/90">{it}</span>
                    </li>
                  ))}
                </ul>

                {(t as { disclaimer?: string }).disclaimer && (
                  <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                    {(t as { disclaimer?: string }).disclaimer}
                  </p>
                )}

                <a href="#contact" className="mt-9">
                  <Button
                    size="lg"
                    variant={t.featured ? "default" : "outline"}
                    className={`h-12 w-full rounded-full text-base font-medium ${
                      t.featured
                        ? "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.77_0.13_85/0.6)] hover:bg-primary/90"
                        : "border-border bg-transparent text-foreground hover:bg-card hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {t.cta}
                  </Button>
                </a>
              </div>
            ))}
          </div>
          <blockquote className="mx-auto mt-16 max-w-3xl border-l-2 border-primary/60 pl-6 text-center text-base italic text-muted-foreground md:text-lg">
            Первичная консультация — бесплатно. Финальная стоимость зависит от категории товара, объёма поставок и операционной нагрузки.
          </blockquote>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Команда</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Люди, которые ведут ваш запуск
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Турецкая операционная команда и российский менеджмент — в одном кабинете
            </p>
          </div>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="group rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-primary/40">
                <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-card/80 to-background/40">
                  {m.photo ? (
                    <img src={m.photo} alt={m.name} className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" loading="lazy" />
                  ) : (
                    <User className="h-10 w-10 text-muted-foreground/50" />
                  )}
                </div>
                <div className="mt-5 text-lg font-semibold tracking-tight">{m.name}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-primary">{m.role}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <CalculatorSection />

      {/* FAQ */}
      <section id="faq" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Вопросы и ответы</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Что чаще всего спрашивают
            </h2>
          </div>
          <Accordion type="single" collapsible className="mt-12 space-y-3">
            {faq.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card/50 px-6 backdrop-blur-xl"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold tracking-tight hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border/60 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Контакт</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Обсудим запуск на Trendyol
              <br className="hidden md:block" /> за 24 часа
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Заполните форму — пришлём ориентир по затратам, срокам и выручке. Без предоплаты и звонков «вслепую»
            </p>
            <div className="mt-10 space-y-4 text-sm">
              {[
                "Индивидуальный расчёт по вашей категории",
                "Предварительная юнит‑экономика и прогноз GMV",
                "План запуска на 90 дней",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-card/60 p-8 backdrop-blur-xl md:p-10"
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Имя</Label>
                <Input
                  id="name" required maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Иван Иванов"
                  className="h-12 rounded-xl bg-background/40"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Компания</Label>
                <Input
                  id="company" required maxLength={120}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="ООО «Бренд»"
                  className="h-12 rounded-xl bg-background/40"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Категория</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) => setForm({ ...form, category: v })}
                  >
                    <SelectTrigger id="category" className="h-12 rounded-xl bg-background/40">
                      <SelectValue placeholder="Выберите" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Одежда и обувь","Косметика и парфюмерия","Дом и сад","Электроника","Детские товары","Продукты питания","Другое"].map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="turnover">Оборот в год</Label>
                  <Select
                    value={form.turnover}
                    onValueChange={(v) => setForm({ ...form, turnover: v })}
                  >
                    <SelectTrigger id="turnover" className="h-12 rounded-xl bg-background/40">
                      <SelectValue placeholder="Выберите" />
                    </SelectTrigger>
                    <SelectContent>
                      {["До 10 млн ₽","10–50 млн ₽","50–250 млн ₽","250 млн ₽+"].map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Telegram, WhatsApp или телефон</Label>
                <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[1fr_140px]">
                  <Input
                    id="contact" required maxLength={64}
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="@username или +7 ___"
                    className="h-12 rounded-xl bg-background/40"
                  />
                  <Select
                    value={form.channel}
                    onValueChange={(v) => setForm({ ...form, channel: v })}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-background/40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Telegram","WhatsApp","Телефон","Email"].map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={status === "loading" || !consent}
                className="h-12 w-full rounded-full bg-primary text-base font-medium text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.77_0.13_85/0.6)] hover:bg-primary/90"
              >
                {status === "loading" ? "Отправляем…" : "Получить расчёт за 24 часа"}
              </Button>
              {status === "ok" && (
                <div className="rounded-2xl border border-primary/30 bg-primary/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-primary" />
                  <div className="mt-3 text-base font-semibold text-foreground">Заявка принята</div>
                  <p className="mt-2 text-sm text-muted-foreground">Менеджер свяжется в течение 24 часов с расчётом по вашей категории. Дальше — короткое интервью и план запуска на 90 дней.</p>
                </div>
              )}
              {status === "error" && (
                <p className="text-center text-sm text-destructive">
                  Что‑то пошло не так. Попробуйте ещё раз
                </p>
              )}
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border/60 bg-background/30 p-3 text-xs text-muted-foreground">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  className="mt-0.5"
                />
                <span>
                  Я согласен на обработку персональных данных в соответствии с{" "}
                  <a href="/privacy" className="underline hover:text-foreground">политикой</a> и КВКК (закон Турции №6698)
                </span>
              </label>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-border/60 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <img
                src={gravityHubLogo}
                alt="GravityHub — ваш путь на турецкие маркетплейсы"
                loading="lazy"
                className="h-20 w-auto md:h-24"
              />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Гарантированный вход российского бренда на Trendyol.
              </p>
              <div className="mt-5 space-y-1 break-words text-xs text-muted-foreground">
                <div>ELMAS MA DAYANIKLI TÜKETIM MALLARI PAZARLAMA SANAYI VE TICARET LIMITED SIRKETI</div>
                <div>CIKCILLI MAH. 107 SK. KONAK TOWERS A BLOK NO: 38 IÇ KAPI NO: 21 ALANYA / ANTALYA</div>
                <div>Vergi No: 3321426677</div>
                <div>MERSIS: 0332142667700001</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">Навигация</div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><a href="#solution" className="hover:text-foreground">Решение</a></li>
                <li><a href="#cases" className="hover:text-foreground">Кейсы</a></li>
                <li><a href="#pricing" className="hover:text-foreground">Тарифы</a></li>
                <li><Link to="/blog" className="hover:text-foreground">Блог</Link></li>
                <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/80">Юридическое</div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link to="/privacy" className="hover:text-foreground">Политика обработки ПДн</Link></li>
                <li><span>KVKK Aydınlatma Metni</span></li>
                <li><a href="#contact" className="hover:text-foreground">hello@gravityhubtr.com</a></li>
                 <li><span>+90 (536) 058-68-39</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
            <div>© {new Date().getFullYear()}. GravityHub Türkiye. Все права защищены.</div>
            <div>Стамбул · Москва</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CalculatorSection() {
  const categories = {
    cosmetics: { label: "Косметика", min: 3.2, max: 4.5 },
    home: { label: "Товары для дома", min: 2.8, max: 4.0 },
    pets: { label: "Зоотовары", min: 3.0, max: 4.2 },
    auto: { label: "Автотовары", min: 2.5, max: 3.6 },
  } as const;
  const sizes = {
    S: { label: "S — до 0.5 кг", add: 0 },
    M: { label: "M — до 2 кг", add: 0.4 },
    L: { label: "L — до 5 кг", add: 0.9 },
  } as const;
  const RUB_TO_USD = 0.011;

  const [category, setCategory] = useState<keyof typeof categories>("cosmetics");
  const [purchase, setPurchase] = useState<number>(500);
  const [size, setSize] = useState<keyof typeof sizes>("S");

  const result = useMemo(() => {
    const cat = categories[category];
    const sz = sizes[size];
    const baseUsd = purchase * RUB_TO_USD;
    const min = baseUsd * (cat.min + sz.add);
    const max = baseUsd * (cat.max + sz.add);
    const fmt = (n: number) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(n);
    return { min: fmt(min), max: fmt(max) };
  }, [category, purchase, size]);

  return (
    <section id="calculator" className="border-t border-border/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Калькулятор</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
            Считайте сами
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Ориентировочная полочная цена на Trendyol с учётом категории, закупки и логистики
          </p>
        </div>

        <div className="mt-14 grid gap-6 rounded-[2rem] border border-border bg-card/60 p-6 backdrop-blur-xl md:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-7">
            <div>
              <Label className="text-sm font-medium text-foreground/90">Категория</Label>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(Object.keys(categories) as Array<keyof typeof categories>).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCategory(k)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                      category === k
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {categories[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="calc-purchase" className="text-sm font-medium text-foreground/90">
                Закупочная цена, ₽
              </Label>
              <Input
                id="calc-purchase"
                type="number"
                min={0}
                value={purchase}
                onChange={(e) => setPurchase(Number(e.target.value) || 0)}
                className="mt-3 h-12 rounded-xl border-border bg-background/40 text-base"
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-foreground/90">Размер</Label>
              <RadioGroup
                value={size}
                onValueChange={(v) => setSize(v as keyof typeof sizes)}
                className="mt-3 grid grid-cols-3 gap-2"
              >
                {(Object.keys(sizes) as Array<keyof typeof sizes>).map((k) => (
                  <Label
                    key={k}
                    htmlFor={`size-${k}`}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm transition ${
                      size === k
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background/40 text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    <RadioGroupItem id={`size-${k}`} value={k} className="sr-only" />
                    <span>{sizes[k].label}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-card/80 to-background/40 p-8"
               style={{ backgroundImage: "radial-gradient(ellipse 70% 70% at 100% 0%, oklch(0.77 0.13 85 / 0.18), transparent 60%)" }}>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Ориентировочная цена на Trendyol
            </div>
            <div className="mt-6 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              {result.min}<span className="text-primary">$</span>
              <span className="mx-3 text-muted-foreground">—</span>
              {result.max}<span className="text-primary">$</span>
            </div>
            <div className="mt-3 text-sm text-muted-foreground">
              Диапазон с учётом категории, веса и логистики до склада Trendyol
            </div>
            <a href="#contact" className="mt-8 inline-flex w-full">
              <Button size="lg" className="h-12 w-full rounded-full bg-primary text-base font-medium text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.77_0.13_85/0.6)] hover:bg-primary/90">
                <Calculator className="mr-1 h-4 w-4" /> Получить точный расчёт
              </Button>
            </a>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Оценка основана на средних показателях Trendyol по рознице 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

