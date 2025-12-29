import Container from "../../components/Container";

export default function AboutPage() {
  return (
    <main className="py-14">
      <Container>
        <h1 className="text-4xl font-extrabold">О компании</h1>
        <p className="mt-3 max-w-3xl text-white/70">
          ООО «ТТС» основано 13 марта 2013 года и зарегистрировано в Тюмени.
          Основное направление — грузовые автомобильные перевозки и работа со спецтехникой.
          Работаем по договору, соблюдаем сроки и обеспечиваем прозрачные условия для заказчика.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <div className="text-sm text-white/70">Принципы работы</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Собственный парк техники</li>
              <li>• Планирование и контроль сроков</li>
              <li>• Документальное сопровождение</li>
              <li>• Оперативная связь и отчётность</li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="text-sm text-white/70">Для заказчика</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Прозрачный расчёт стоимости</li>
              <li>• Работа в рамках договора</li>
              <li>• Соблюдение техники безопасности</li>
              <li>• Гибкий график под задачи объекта</li>
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <a className="btn btn-primary" href="/#request">Связаться</a>
        </div>
      </Container>
    </main>
  );
}
