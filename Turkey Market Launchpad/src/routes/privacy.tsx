import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Политика обработки персональных данных — Marketplace · Turkey" },
      { name: "description", content: "Политика обработки персональных данных сервиса Marketplace · Turkey" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-base font-semibold tracking-tight">
            Marketplace<span className="text-muted-foreground"> · Turkey</span>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← На главную</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Политика обработки персональных данных</h1>
        <p className="mt-4 text-sm text-muted-foreground">Действует с {new Date().getFullYear()} года</p>
        <div className="prose prose-invert mt-10 max-w-none space-y-6 text-foreground/90">
          <section>
            <h2 className="text-xl font-semibold">1. Общие положения</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Настоящая Политика определяет порядок обработки персональных данных пользователей сайта marketplace-turkey и принимаемые меры по защите этих данных. Оператор обрабатывает данные в соответствии с применимым законодательством РФ и Турции (KVKK).
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">2. Состав обрабатываемых данных</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Имя, название компании, контактные данные (телефон, e-mail, Telegram, WhatsApp), категория товара, оборот, переписка с AI-консультантом.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">3. Цели обработки</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Подготовка коммерческого предложения, связь с клиентом, заключение и исполнение договора, маркетинговые коммуникации с согласия пользователя.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">4. Срок и условия хранения</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Данные хранятся не дольше, чем требуется для достижения целей обработки. Пользователь вправе отозвать согласие, направив запрос на e-mail оператора.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">5. Контакты оператора</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Marketplace · Turkey, Стамбул / Москва. E-mail: hello@marketplace-turkey.example. Реквизиты турецкого юрлица предоставляются по запросу.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}