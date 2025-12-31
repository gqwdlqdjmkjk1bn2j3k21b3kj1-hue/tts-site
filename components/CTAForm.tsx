"use client";

import { useMemo, useState } from "react";

type Props = {
  phone?: string;
  telegramUsername?: string; // без @, например: "yourname"
  className?: string;
};

export default function CTAForm({
  phone = "+7 922 480-09-90",
  telegramUsername = "your_telegram",
  className = "",
}: Props) {
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [comment, setComment] = useState("");

  const tgLink = useMemo(() => {
    const lines = [
      "Заявка с сайта",
      name ? `Имя: ${name}` : null,
      tel ? `Телефон: ${tel}` : null,
      comment ? `Комментарий: ${comment}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    // Вариант 1: прям в личку (если разрешено)
    return `https://t.me/${telegramUsername}?text=${text}`;
  }, [name, tel, comment, telegramUsername]);

  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] p-6 ${className}`}>
      <div className="mb-4">
        <div className="text-base font-semibold text-white">Заявка</div>
        <div className="mt-1 text-sm text-white/60">
          Оставьте контакты — мы свяжемся и уточним детали.
        </div>
      </div>

      <div className="space-y-3">
        <input
          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/25"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/25"
          placeholder="Телефон"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
        />

        <textarea
          className="min-h-[120px] w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white/25"
          placeholder="Комментарий"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-white/30 hover:bg-white/5"
        >
          Позвонить ({phone})
        </a>

        <a
          href={tgLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-black hover:bg-orange-400"
        >
          Отправить в Telegram
        </a>
      </div>
    </div>
  );
}
