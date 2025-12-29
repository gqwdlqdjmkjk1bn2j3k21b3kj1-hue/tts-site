import Container from "../../components/Container";

export default function ServicesPage() {
  return (
    <main className="py-14">
      <Container>
        <h1 className="text-4xl font-extrabold">Услуги</h1>
        <p className="mt-3 max-w-3xl text-white/70">
          Выполняем грузовые перевозки и обеспечиваем работу спецтехники на объекте.
          Работа по договору, соблюдение сроков, прозрачные условия.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Перевозки</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Доставка материалов и инертных</li>
              <li>• Перевозка грунта</li>
              <li>• Вывоз и логистика по объекту</li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Спецтехника</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Аренда с оператором</li>
              <li>• График и контроль выполнения</li>
              <li>• Быстрый выход на объект</li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Работы на объекте</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Планировка и подготовка основания</li>
              <li>• Уплотнение и выравнивание</li>
              <li>• Поддержание сроков строительства</li>
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <a className="btn btn-primary" href="/#request">Оставить заявку</a>
        </div>
      </Container>
    </main>
  );
}
