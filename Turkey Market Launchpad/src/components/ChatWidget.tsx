import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { chatWithAi } from "@/lib/chat.functions";

type Msg = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "mt-chat-history-v1";

const INITIAL_GREETING: Msg = {
  role: "assistant",
  content:
    "Здравствуйте! Я AI-консультант Marketplace · Turkey. За пару минут оценю вашу нишу и подберу тариф. С какой категорией товара вы работаете?",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const send = useServerFn(chatWithAi);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Msg[];
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await send({ data: { messages: next } });
      setMessages([...next, { role: "assistant", content: res.text }]);
      if (res.leadSubmitted) setDone(true);
    } catch (e) {
      console.error(e);
      setMessages([...next, { role: "assistant", content: "Что-то пошло не так. Попробуйте ещё раз или заполните форму ниже." }]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMessages([INITIAL_GREETING]);
    setDone(false);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Открыть чат с AI-консультантом"
        className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_15px_50px_-10px_oklch(0.77_0.13_85/0.7)] transition hover:scale-105 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm sm:font-medium ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <Sparkles className="h-5 w-5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">AI-консультант</span>
      </button>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-background/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute bottom-0 right-0 flex h-[88dvh] w-full flex-col border-l border-t border-border bg-card/95 shadow-2xl backdrop-blur-xl transition-transform sm:bottom-5 sm:right-5 sm:h-[640px] sm:max-h-[85dvh] sm:w-[420px] sm:rounded-3xl sm:border ${open ? "translate-y-0" : "translate-y-full sm:translate-y-4 sm:opacity-0"}`}
        >
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight">AI-консультант</div>
                <div className="text-[11px] text-muted-foreground">Подберёт тариф за 2 минуты</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                className="rounded-md px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground"
              >
                Сброс
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Закрыть"
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-background/60 text-foreground border border-border/60"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <div className="prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1 [&_strong]:text-foreground">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border/60 bg-background/60 px-4 py-2.5 text-sm text-muted-foreground">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border/60 p-3">
            {done && (
              <div className="mb-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2 text-[12px] text-foreground">
                Лид передан менеджеру. Свяжемся в течение 48 часов.
              </div>
            )}
            <form
              onSubmit={(e) => { e.preventDefault(); void handleSend(); }}
              className="flex items-center gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Напишите сообщение…"
                maxLength={500}
                className="h-11 rounded-full bg-background/60"
                disabled={loading}
              />
              <Button
                type="submit"
                size="icon"
                disabled={loading || !input.trim()}
                className="h-11 w-11 shrink-0 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              Отправляя сообщение, вы соглашаетесь с{" "}
              <a href="/privacy" className="underline hover:text-foreground">политикой обработки ПДн</a>
            </p>
          </div>
        </div>
      </div>

    </>
  );
}