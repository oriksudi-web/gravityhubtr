import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ImageIcon } from "lucide-react";
import { listPublicPosts } from "@/lib/posts.functions";
import gravityHubLogo from "@/assets/gravityhub-logo.png";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Блог GravityHub Türkiye — экспертиза по выходу на Trendyol" },
      { name: "description", content: "Гайды, кейсы и аналитика по запуску российских брендов на маркетплейсах Турции: Trendyol, Hepsiburada, технический импорт, юнит‑экономика" },
      { property: "og:title", content: "Блог GravityHub Türkiye" },
      { property: "og:description", content: "Экспертиза по выходу российских брендов на турецкие маркетплейсы" },
    ],
  }),
  loader: () => listPublicPosts(),
  component: BlogPage,
});

function BlogPage() {
  const { posts } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center" aria-label="GravityHub Türkiye">
            <img src={gravityHubLogo} alt="GravityHub Türkiye" className="h-16 md:h-20 w-auto" />
          </Link>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <Link to="/" hash="solution" className="hover:text-foreground">Решение</Link>
            <Link to="/" hash="cases" className="hover:text-foreground">Кейсы</Link>
            <Link to="/" hash="pricing" className="hover:text-foreground">Тарифы</Link>
            <Link to="/blog" className="text-foreground">Блог</Link>
            <Link to="/" hash="contact" className="hover:text-foreground">Контакты</Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-border/60 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Блог</p>
          <h1 className="mt-4 text-balance text-5xl font-bold tracking-tight md:text-7xl">
            Экспертиза по выходу
            <br />
            <span className="bg-gradient-to-r from-primary via-primary to-[oklch(0.85_0.1_85)] bg-clip-text text-transparent">
              на маркетплейсы Турции
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Гайды, кейсы и разборы для российских брендов и производителей
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          {posts.length === 0 ? (
            <p className="text-center text-muted-foreground">Скоро здесь появятся материалы.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p: typeof posts[number]) => (
                <Link
                  key={p.id}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  preload="intent"
                  className="group flex h-full cursor-pointer flex-col rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-card/80 to-background/40">
                    {p.image ? (
                      <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon className="h-10 w-10 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="mt-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {p.category && <><span className="text-primary">{p.category}</span><span>·</span></>}
                    <span>{new Date(p.created_at).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h2>
                  {p.description && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  )}
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Читать <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} GravityHub Türkiye</div>
          <Link to="/" className="hover:text-foreground">На главную</Link>
        </div>
      </footer>
    </div>
  );
}