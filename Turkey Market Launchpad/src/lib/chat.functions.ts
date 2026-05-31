import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const messageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().max(4000),
});

const inputSchema = z.object({
  messages: z.array(messageSchema).min(1).max(40),
});

const SYSTEM_PROMPT = `Ты — AI-консультант сервиса «Marketplace · Turkey». Мы помогаем российским брендам выйти на Trendyol и Hepsiburada за 30 дней без открытия юрлица в Турции через схему технического импортёра.

## Тарифы
- «Тест-драйв» — от 2 900 €. Аналитика ниши, юнит-экономика, тестовая поставка через нашего импортёра, базовое оформление карточек. Окупается при обороте от 8 000 €/мес.
- «Рост» — от 6 900 €/мес. Полное ведение Trendyol/Hepsiburada, фулфилмент в Турции, реклама, отчётность. Окупается при обороте от 25 000 €/мес.
- «Экспансия» — индивидуально. Все маркетплейсы Турции, influencers/social ads, сертификация сложных категорий, поддержка 24/7. Для оборотов 80 000 €/мес+.

## Что НЕ берём
Алкоголь, табак, медикаменты, особо лицензируемые категории.

## Твоя задача
Квалифицировать лида в дружелюбном деловом тоне. Соберите по очереди (не более одного вопроса за сообщение):
1. Категория товара
2. Текущий годовой оборот компании
3. Целевой рынок (только Trendyol или мульти)
4. Готовность товара и документов (есть ли сертификаты, бренд, склад в РФ)
5. Бюджет на старт
6. Имя
7. Контакт (Telegram/WhatsApp/email) и предпочитаемый канал связи

После того как все 7 пунктов собраны — ОБЯЗАТЕЛЬНО вызови tool submit_lead с заполненными полями и в финальном сообщении: рекомендуй подходящий тариф (на основе оборота и бюджета), скажи что менеджер свяжется в течение 48 часов.

Стиль: коротко, по делу, без воды. Markdown допустим. Если человек просто спрашивает (FAQ) — отвечай и мягко возвращай к квалификации.`;

const submitLeadTool = {
  type: "function" as const,
  function: {
    name: "submit_lead",
    description: "Отправить квалифицированный лид менеджеру. Вызывать ТОЛЬКО когда собраны все поля.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string" },
        contact: { type: "string" },
        channel: { type: "string", enum: ["Telegram", "WhatsApp", "Email", "Телефон"] },
        category: { type: "string" },
        turnover: { type: "string" },
        market: { type: "string" },
        readiness: { type: "string" },
        budget: { type: "string" },
        recommendedTier: { type: "string", enum: ["Тест-драйв", "Рост", "Экспансия"] },
        summary: { type: "string", description: "Краткая сводка диалога для менеджера" },
      },
      required: ["name", "contact", "channel", "category", "turnover", "recommendedTier", "summary"],
      additionalProperties: false,
    },
  },
};

const WEBHOOK_URL = ""; // тот же URL Google Apps Script для лидов

export const chatWithAi = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return { text: "AI-консультант временно недоступен. Заполните, пожалуйста, форму ниже — менеджер свяжется в течение 48 часов.", leadSubmitted: false };
    }

    try {
      const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...data.messages,
          ],
          tools: [submitLeadTool],
        }),
      });

      if (response.status === 429) {
        return { text: "Слишком много запросов. Попробуйте через минуту.", leadSubmitted: false };
      }
      if (response.status === 402) {
        return { text: "Лимит AI исчерпан. Заполните, пожалуйста, форму ниже.", leadSubmitted: false };
      }
      if (!response.ok) {
        const t = await response.text();
        console.error("AI gateway error:", response.status, t);
        return { text: "Что-то пошло не так. Попробуйте ещё раз.", leadSubmitted: false };
      }

      const json = await response.json();
      const choice = json.choices?.[0]?.message;
      let leadSubmitted = false;

      const toolCall = choice?.tool_calls?.[0];
      if (toolCall?.function?.name === "submit_lead") {
        try {
          const args = JSON.parse(toolCall.function.arguments || "{}");
          if (WEBHOOK_URL) {
            await fetch(WEBHOOK_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...args,
                source: "ai-chat",
                ts: new Date().toISOString(),
                transcript: data.messages,
              }),
            }).catch((e) => console.error("Webhook failed:", e));
          } else {
            console.log("[AI lead — webhook not configured]", args);
          }
          leadSubmitted = true;
        } catch (e) {
          console.error("Lead parse error:", e);
        }
      }

      const text =
        choice?.content ||
        (leadSubmitted
          ? "Спасибо! Передал ваши данные менеджеру — свяжемся в течение 48 часов."
          : "Расскажите подробнее, чтобы я мог помочь.");

      return { text, leadSubmitted };
    } catch (e) {
      console.error("Chat handler error:", e);
      return { text: "Что-то пошло не так. Попробуйте ещё раз.", leadSubmitted: false };
    }
  });