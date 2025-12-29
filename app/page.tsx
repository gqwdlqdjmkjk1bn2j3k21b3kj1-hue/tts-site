import Image from "next/image";
import Container from "../components/Container";
import QuickForm from "../components/QuickForm";

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <div className="badge">С 2013 года • Тюмень</div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">
                Грузовые перевозки и аренда спецтехники
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                Собственный парк: самосвалы, экскаваторы, катки. Работаем по договору,
                соблюдаем сроки и обеспечиваем прозрачные условия для заказчика.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a className="btn btn-primary" href="#request">
                  Оставить заявку
                </a>
                <a className="btn btn-secondary" href="#tech">
                  Посмотреть технику
                </a>
              </div>

              {/* KPI */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="glass rounded-3xl p-6">
                  <div className="text-sm text-white/70">Год основания</div>
                  <div className="mt-3 text-4xl font-extrabold tracking-tight text-white">2013</div>
                </div>

                <div className="glass rounded-3xl p-6">
                  <div className="text-sm text-white/70">База и регион</div>
                  <div className="mt-3 text-3xl font-extrabold tracking-tight text-white">Тюмень</div>
                </div>

                <div className="glass rounded-3xl p-6">
                  <div className="text-sm text-white/70">Техника</div>
                  <div className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white">
                    Собственный парк
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="glass rounded-3xl p-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/logo.png"
                    alt="ООО «ТТС» логотип"
                    fill
                    className="object-contain p-6"
                    priority
                  />
                </div>
              </div>

              <div id="request" className="mt-6">
                <QuickForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-14">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold">Услуги</h2>
              <p className="mt-2 max-w-2xl text-sm text-white/65">
                Закрываем задачи в строительстве и логистике: перевозки, аренда техники и работы на объекте.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Грузовые перевозки</div>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Доставка материалов, грунта, инертных</li>
                <li>• Вывоз и перемещение по объекту</li>
                <li>• Работа по договору и закрывающим документам</li>
              </ul>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Аренда спецтехники</div>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Самосвалы, экскаваторы, катки</li>
                <li>• С оператором, по графику работ</li>
                <li>• Быстрый выход на объект</li>
              </ul>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Работы на объекте</div>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>• Планировка, перемещение, уплотнение</li>
                <li>• Подготовка оснований</li>
                <li>• Контроль сроков и качества выполнения</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* TECH */}
      <section id="tech" className="py-14">
        <Container>
          <h2 className="text-3xl font-extrabold">Техника</h2>
          <p className="mt-2 max-w-2xl text-sm text-white/65">
            Собственный парк — быстрый выход на объект и минимальные риски.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Самосвалы</div>
              <div className="mt-2 text-sm text-white/70">
                Перевозка грунта, инертных материалов, строительных грузов.
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Экскаваторы</div>
              <div className="mt-2 text-sm text-white/70">
                Земляные работы, погрузка, планировка площадок.
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-lg font-extrabold">Катки</div>
              <div className="mt-2 text-sm text-white/70">
                Уплотнение, подготовка оснований, работы по благоустройству.
              </div>
            </div>
          </div>

          <div className="mt-6">
            <a className="btn btn-secondary" href="/equipment">
              Перейти к разделу “Техника”
            </a>
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-14">
        <Container>
          <h2 className="text-3xl font-extrabold">О компании</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Профиль</div>
              <div className="mt-2 text-sm leading-relaxed text-white/70">
                ООО «ТТС» основано 13 марта 2013 года и зарегистрировано в Тюмени.
                Основное направление — грузовые автомобильные перевозки и работа со спецтехникой.
                Работаем по договору, соблюдаем сроки и обеспечиваем прозрачные условия для заказчика.
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Подход</div>
              <ul className="mt-2 space-y-2 text-sm text-white/70">
                <li>• Собственный парк техники</li>
                <li>• Планирование работ и контроль сроков</li>
                <li>• Документы: договор, закрывающие, безналичный расчёт</li>
                <li>• Оперативная связь: телефон, почта, заявка</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* CONTACTS */}
      <section id="contacts" className="py-14">
        <Container>
          <h2 className="text-3xl font-extrabold">Контакты</h2>
          <p className="mt-2 text-sm text-white/65">
            Свяжитесь удобным способом — ответим оперативно и уточним параметры задачи.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Телефон</div>
              <a className="mt-2 block text-lg font-extrabold hover:underline" href="tel:+79224800990">
                +7 922 480-09-90
              </a>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Почта</div>
              <a className="mt-2 block text-lg font-extrabold hover:underline" href="mailto:andrei.tmn@mail.ru">
                andrei.tmn@mail.ru
              </a>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="text-sm text-white/70">Город</div>
              <div className="mt-2 text-lg font-extrabold">Тюмень</div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
