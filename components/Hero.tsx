import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs text-white/70">
              С 2013 года • Тюмень
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Грузовые перевозки и <br className="hidden sm:block" />
              аренда спецтехники
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Собственный парк: самосвалы, экскаваторы, катки. Работаем аккуратно,
              быстро и прозрачно — под задачи бизнеса и стройки.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contacts"
                className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black hover:bg-orange-400"
              >
                Рассчитать заявку
              </a>
              <a
                href="/equipment"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-white/25 hover:bg-white/10"
              >
                Посмотреть технику
              </a>
            </div>

            {/* STATS (ПУНКТ 1) */}
            <div className="mt-9 grid gap-3 sm:grid-cols-4">
              {/* Год основания */}
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-2xl font-extrabold text-white">2013</div>
                <div className="mt-1 text-xs text-white/60">год основания</div>
              </div>

              {/* База и регион */}
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-2xl font-extrabold text-white">Тюмень</div>
                <div className="mt-1 text-xs text-white/60">база и регион</div>
              </div>

              {/* Техника */}
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-lg font-extrabold text-white">Техника</div>
                <div className="mt-1 text-xs text-white/60">собственный парк</div>
              </div>

              {/* Надёжность вместо "выезды/оперативность" */}
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <div className="text-lg font-extrabold text-white">Надёжность</div>
                <div className="mt-1 text-xs text-white/60">
                  быстро и без рисков
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="grid gap-4">
            {/* LOGO CARD (ПУНКТ 3) */}
            <div className="rounded-3xl border border-white/10 bg-black/25 p-3">
              <div className="relative overflow-hidden rounded-2xl bg-white">
                {/* Лого занимает всю серую область карточки */}
                <div className="relative h-[260px] w-full md:h-[320px]">
                  <Image
                    src="/logo.png"
                    alt="Логотип"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* FORM CARD (оставляем как есть, твой QuickForm уже подключен) */}
            <div className="rounded-3xl border border-white/10 bg-black/25 p-6">
              <div className="text-sm text-white/70">Быстрая заявка</div>

              {/* Тут у тебя должен быть QuickForm ниже.
                  Если он подключен в другом месте — оставь как было.
                  Если у тебя он был прямо здесь — вставь обратно строку:
                  <QuickForm />
              */}
              {/* <QuickForm /> */}

              <div className="mt-3 text-xs text-white/45">
                Сейчас форма не отправляет данные. Потом подключим Telegram/почту.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
