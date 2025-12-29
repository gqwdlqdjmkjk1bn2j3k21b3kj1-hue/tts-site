"use client";

import { useMemo, useState } from "react";

const PHONE = "+7 922 480-09-90";
const EMAIL = "andrei.tmn@mail.ru";

// Вставь сюда свой Telegram username (без @), например: "yourname"
const TELEGRAM_USERNAME = "YOUR_TELEGRAM_USERNAME";

function buildMessage(name: string, phone: string, comment: string) {
  const safeName = name.trim() || "—";
  const safePhone = phone.trim() || "—";
  const safeComment = comment.trim() || "—";

  return [
    "ЗАЯВКА С САЙТА ООО «ТТС»",
    "",
    `Имя: ${safeName}`,
    `Телефон: ${safePhone}`,
    `Комментарий: ${safeComment}`
  ].join("\n");
}

export default function QuickForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  const text = useMemo(() => buildMessage(name, phone, comment), [name, phone, comment]);

  const telegramShareUrl = useMemo(() => {
    // Самый надёжный вариант без сервера: t.me/share/url (откроет Telegram с текстом)
    // Если хочешь отправку в конкретный чат автоматически — нужен бот/сервер, сделаем отдельно.
    const encoded = encodeURIComponent(text);
    return `https://t.me/share/url?text=${encoded}`;
  }, [text]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Мини-проверка “по-деловому”
    if (phone.trim().length < 6) {
      alert("Пожалуйста, укажите корректный телефон.");
      return;
    }

    window.open(telegramShareUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="glass rounded-3xl p-6">
      <div className="text-sm font-bold text-white/90">Заявка</div>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-white/25"
          placeholder="Ваше имя"
          autoComplete="name"
        />

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-white/25"
          placeholder="Телефон"
          autoComplete="tel"
        />

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="min-h-[120px] w-full resize-y rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:border-white/25"
          placeholder="Комментарий (что требуется / куда / сроки)"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            className="btn btn-secondary"
            href={`tel:${PHONE.replace(/\s/g, "")}`}
          >
            Позвонить ({PHONE})
          </a>

          <button className="btn btn-primary" type="submit">
            Отправить в Telegram
          </button>
        </div>

        <div className="text-xs text-white/55">
          Для оперативной обработки заявки укажите телефон и краткие параметры (объём/маршрут/сроки).
        </div>

        {TELEGRAM_USERNAME !== "YOUR_TELEGRAM_USERNAME" && (
          <div className="text-xs text-white/45">
            Telegram для связи:{" "}
            <a className="text-white/70 hover:underline" href={`https://t.me/${TELEGRAM_USERNAME}`} target="_blank" rel="noreferrer">
              @{TELEGRAM_USERNAME}
            </a>{" "}
            • Почта:{" "}
            <a className="text-white/70 hover:underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
