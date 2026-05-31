import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPublicPost } from "@/lib/posts.functions";
import gravityHubLogo from "@/assets/gravityhub-logo.png";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { post } = await getPublicPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Пост не найден" }] };
    const title = `${post.title} — GravityHub Türkiye`;
    const description = post.description ?? post.title;
    const meta: Array<Record<string, string>> = [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: post.title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
    ];
    if (post.image) {
      meta.push({ property: "og:image", content: post.image });
      meta.push({ name: "twitter:image", content: post.image });
    }
    return { meta };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Пост не найден</h1>
      <Link to="/blog" className="text-primary hover:underline">← В блог</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Не удалось загрузить пост</h1>
      <p className="text-sm text-muted-foreground">{error.message}</p>
      <Link to="/blog" className="text-primary hover:underline">← В блог</Link>
    </div>
  ),
  component: PostPage,
});

// Minimal Markdown renderer (headings, paragraphs, lists, bold, italic, links, code)
function renderMarkdown(md: string) {
  const blocks = md.split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (/^#{1,3}\s/.test(trimmed)) {
      const level = trimmed.match(/^#+/)![0].length;
      const text = trimmed.replace(/^#+\s/, "");
      const cls =
        level === 1
          ? "mt-10 text-3xl font-bold tracking-tight md:text-4xl"
          : level === 2
          ? "mt-8 text-2xl font-semibold tracking-tight"
          : "mt-6 text-xl font-semibold tracking-tight";
      const Tag = (`h${level}` as unknown) as "h1";
      return <Tag key={i} className={cls}>{inline(text)}</Tag>;
    }

    if (/^(\s*[-*]\s)/m.test(trimmed) && trimmed.split("\n").every((l) => /^\s*[-*]\s/.test(l))) {
      return (
        <ul key={i} className="mt-4 ml-5 list-disc space-y-2 text-muted-foreground">
          {trimmed.split("\n").map((line, j) => (
            <li key={j}>{inline(line.replace(/^\s*[-*]\s/, ""))}</li>
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s/.test(trimmed) && trimmed.split("\n").every((l) => /^\d+\.\s/.test(l))) {
      return (
        <ol key={i} className="mt-4 ml-5 list-decimal space-y-2 text-muted-foreground">
          {trimmed.split("\n").map((line, j) => (
            <li key={j}>{inline(line.replace(/^\d+\.\s/, ""))}</li>
          ))}
        </ol>
      );
    }

    return (
      <p key={i} className="mt-5 leading-relaxed text-muted-foreground">
        {inline(trimmed)}
      </p>
    );
  });
}

function inline(text: string): React.ReactNode {
  // links [text](url)
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    if (match[1]) {
      parts.push(<a key={key++} href={match[2]} className="text-primary underline-offset-4 hover:underline" target="_blank" rel="noreferrer">{match[1]}</a>);
    } else if (match[3]) {
      parts.push(<strong key={key++} className="text-foreground">{match[3]}</strong>);
    } else if (match[4]) {
      parts.push(<em key={key++}>{match[4]}</em>);
    } else if (match[5]) {
      parts.push(<code key={key++} className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{match[5]}</code>);
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function PostPage() {
  const { post } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center" aria-label="GravityHub Türkiye">
            <img src={gravityHubLogo} alt="GravityHub Türkiye" className="h-16 md:h-20 w-auto" />
          </Link>
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Все статьи
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {post.category && <><span className="text-primary">{post.category}</span><span>·</span></>}
          <span>{new Date(post.created_at).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>
        <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">{post.title}</h1>
        {post.description && (
          <p className="mt-6 text-lg text-muted-foreground">{post.description}</p>
        )}
        {post.image && (
          <div className="mt-10 overflow-hidden rounded-3xl border border-border/60">
            <img src={post.image} alt={post.title} className="aspect-[16/9] w-full object-cover" />
          </div>
        )}
        <div className="mt-10 text-base">{renderMarkdown(post.content)}</div>
      </article>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} GravityHub Türkiye</div>
          <Link to="/blog" className="hover:text-foreground">← В блог</Link>
        </div>
      </footer>
    </div>
  );
}