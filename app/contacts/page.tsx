import Container from "../../components/Container";

export default function ContactsPage() {
  return (
    <main className="py-14">
      <Container>
        <h1 className="text-4xl font-extrabold">Контакты</h1>
        <p className="mt-3 max-w-3xl text-white/70">
          Для расчёта стоимости сообщите: объём/маршрут/сроки или параметры работ на объекте.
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

        <div className="mt-8">
          <a className="btn btn-primary" href="/#request">Оставить заявку</a>
        </div>
      </Container>
    </main>
  );
}
