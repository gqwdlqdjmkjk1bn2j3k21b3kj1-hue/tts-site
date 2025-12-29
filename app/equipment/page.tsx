import Container from "../../components/Container";

export default function EquipmentPage() {
  return (
    <main className="py-14">
      <Container>
        <h1 className="text-4xl font-extrabold">Техника</h1>
        <p className="mt-3 max-w-3xl text-white/70">
          Собственный парк техники — оперативный выход на объект и стабильное выполнение работ.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Самосвалы</div>
            <div className="mt-2 text-sm text-white/70">Грунт, инертные материалы, строительные грузы.</div>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Экскаваторы</div>
            <div className="mt-2 text-sm text-white/70">Земляные работы, погрузка, планировка.</div>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="text-lg font-extrabold">Катки</div>
            <div className="mt-2 text-sm text-white/70">Уплотнение, подготовка основания.</div>
          </div>
        </div>

        <div className="mt-8">
          <a className="btn btn-primary" href="/#request">Запросить расчёт</a>
        </div>
      </Container>
    </main>
  );
}
