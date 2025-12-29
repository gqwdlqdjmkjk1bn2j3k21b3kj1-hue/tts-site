const phone = "+7 922 480-09-90";
const email = "andrei.tmn@mail.ru";

export default function ContactBlock() {
  return (
    <section className="mx-auto max-w-7xl px-6 mt-14 pb-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-bold">Контакты</h2>
        <p className="mt-2 text-white/70">
          Свяжитесь с нами — подберём технику и рассчитаем стоимость.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black hover:bg-orange-400 transition"
          >
            Позвонить: {phone}
          </a>
          <a
            href={`mailto:${email}`}
            className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold hover:border-white/30"
          >
            Написать на почту
          </a>
        </div>

        <div className="mt-6 text-sm text-white/60">
          Город: Тюмень
        </div>
      </div>
    </section>
  );
}
