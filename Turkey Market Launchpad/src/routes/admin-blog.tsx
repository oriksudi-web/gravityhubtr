import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Plus, Trash2, LogOut, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  verifyAdminPassword,
  createPost,
  listAdminPosts,
  deletePost,
  getAdminPost,
  updatePost,
} from "@/lib/posts.functions";

export const Route = createFileRoute("/admin-blog")({
  head: () => ({
    meta: [
      { title: "Admin · Blog" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminBlogPage,
});

const STORAGE_KEY = "admin_blog_pw";

type PostRow = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  created_at: string;
};

function AdminBlogPage() {
  const [password, setPassword] = useState<string | null>(null);
  const [pwInput, setPwInput] = useState("");
  const [authenticating, setAuthenticating] = useState(false);

  const verify = useServerFn(verifyAdminPassword);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? sessionStorage.getItem(STORAGE_KEY) : null;
    if (stored) {
      verify({ data: { password: stored } })
        .then((r) => {
          if (r.ok) setPassword(stored);
          else sessionStorage.removeItem(STORAGE_KEY);
        })
        .catch(() => sessionStorage.removeItem(STORAGE_KEY));
    }
  }, [verify]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthenticating(true);
    try {
      const res = await verify({ data: { password: pwInput } });
      if (res.ok) {
        sessionStorage.setItem(STORAGE_KEY, pwInput);
        setPassword(pwInput);
      } else {
        toast.error("Неверный пароль");
      }
    } catch {
      toast.error("Ошибка проверки");
    } finally {
      setAuthenticating(false);
    }
  };

  if (!password) {
    return (
      <div className="min-h-screen bg-background text-foreground antialiased flex items-center justify-center px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl border border-border/60 bg-card/60 p-8 backdrop-blur-xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Admin Access
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Blog Console</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Введите пароль администратора для продолжения.
          </p>
          <div className="mt-6 space-y-2">
            <Label htmlFor="pw">Пароль</Label>
            <Input
              id="pw"
              type="password"
              autoFocus
              value={pwInput}
              onChange={(e) => setPwInput(e.target.value)}
              required
            />
          </div>
          <Button
            type="submit"
            disabled={authenticating}
            className="mt-6 w-full rounded-full"
          >
            {authenticating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Войти
          </Button>
          <Link to="/" className="mt-6 block text-center text-xs text-muted-foreground hover:text-foreground">
            ← На главную
          </Link>
        </form>
      </div>
    );
  }

  return <AdminDashboard password={password} onLogout={() => { sessionStorage.removeItem(STORAGE_KEY); setPassword(null); }} />;
}

function AdminDashboard({ password, onLogout }: { password: string; onLogout: () => void }) {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const list = useServerFn(listAdminPosts);
  const create = useServerFn(createPost);
  const remove = useServerFn(deletePost);
  const fetchOne = useServerFn(getAdminPost);
  const update = useServerFn(updatePost);

  const refresh = async () => {
    setLoading(true);
    try {
      const r = await list({ data: { password } });
      setPosts(r.posts as PostRow[]);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await update({
          data: {
            password,
            id: editingId,
            title,
            slug,
            category: category || null,
            image: image || null,
            description: description || null,
            content,
          },
        });
        toast.success("Пост обновлён");
      } else {
        await create({
          data: {
            password,
            title,
            slug,
            category: category || null,
            image: image || null,
            description: description || null,
            content,
          },
        });
        toast.success("Пост опубликован");
      }
      resetForm();
      refresh();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle(""); setSlug(""); setCategory(""); setImage(""); setDescription(""); setContent("");
  };

  const handleEdit = async (id: string) => {
    try {
      const { post } = await fetchOne({ data: { password, id } });
      setEditingId(post.id);
      setTitle(post.title);
      setSlug(post.slug);
      setCategory(post.category ?? "");
      setImage(post.image ?? "");
      setDescription(post.description ?? "");
      setContent(post.content);
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить пост?")) return;
    try {
      await remove({ data: { password, id } });
      toast.success("Удалено");
      if (editingId === id) resetForm();
      refresh();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const autoSlug = (t: string) =>
    t
      .toLowerCase()
      .replace(/[^a-z0-9\u0400-\u04FF\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[\u0400-\u04FF]/g, (c) => {
        const map: Record<string, string> = {
          а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z",
          и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
          с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sch",
          ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
        };
        return map[c] ?? "";
      })
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">Admin</p>
            <h1 className="text-base font-semibold tracking-tight">Blog Console</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={onLogout} className="rounded-full">
            <LogOut className="mr-2 h-4 w-4" /> Выйти
          </Button>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.2fr_1fr]">
        <section>
          <div className="rounded-3xl border border-border/60 bg-card/60 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {editingId ? <Pencil className="h-4 w-4 text-primary" /> : <Plus className="h-4 w-4 text-primary" />}
                <h2 className="text-lg font-semibold tracking-tight">
                  {editingId ? "Редактирование поста" : "Новый пост"}
                </h2>
              </div>
              {editingId && (
                <Button type="button" variant="ghost" size="sm" onClick={resetForm} className="rounded-full">
                  <X className="mr-1.5 h-4 w-4" /> Отмена
                </Button>
              )}
            </div>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="title">Заголовок</Label>
                <Input
                  id="title"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!slug || slug === autoSlug(title)) setSlug(autoSlug(e.target.value));
                  }}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="slug">URL Slug</Label>
                  <Input id="slug" required value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="trendyol-launch-2026" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Категория</Label>
                  <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Гайд" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Cover Image URL</Label>
                <Input id="image" type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Meta Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} maxLength={500} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Контент (Markdown)</Label>
                <Textarea
                  id="content"
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={14}
                  className="font-mono text-sm"
                  placeholder={"# Заголовок\n\nТекст параграфа...\n\n## Подзаголовок\n\n- пункт 1\n- пункт 2"}
                />
              </div>
              <Button type="submit" disabled={submitting} className="w-full rounded-full">
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingId ? "Сохранить изменения" : "Опубликовать"}
              </Button>
            </form>
          </div>
        </section>

        <aside>
          <div className="rounded-3xl border border-border/60 bg-card/60 p-8 backdrop-blur-xl">
            <h2 className="text-lg font-semibold tracking-tight">Все посты</h2>
            <p className="text-sm text-muted-foreground">{posts.length} {posts.length === 1 ? "запись" : "записей"}</p>

            <div className="mt-6 space-y-3">
              {loading && <p className="text-sm text-muted-foreground">Загрузка…</p>}
              {!loading && posts.length === 0 && <p className="text-sm text-muted-foreground">Пока ничего нет.</p>}
              {posts.map((p) => (
                <div key={p.id} className={`group flex items-start justify-between gap-3 rounded-2xl border bg-background/40 p-4 ${editingId === p.id ? "border-primary/60" : "border-border/60"}`}>
                  <div className="min-w-0">
                    <Link to="/blog/$slug" params={{ slug: p.slug }} className="block truncate text-sm font-medium hover:text-primary">
                      {p.title}
                    </Link>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      /{p.slug} · {p.category ?? "—"} · {new Date(p.created_at).toLocaleDateString("ru-RU")}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      onClick={() => handleEdit(p.id)}
                      className="rounded-full p-2 text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                      aria-label="Редактировать"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="rounded-full p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                      aria-label="Удалить"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}