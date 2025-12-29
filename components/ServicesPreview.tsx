export default function ServicesPreview() {
  const items = [
    { title: "Грузовые перевозки", text: "Перевозка сыпучих материалов, доставка на объекты." },
    { title: "Аренда спецтехники", text: "Самосвалы, экскаваторы, катки. С оператором." },
    { title: "Работа по договору", text: "Прозрачно, с документами и закрывающими." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 mt-14">
      <h2 className="text-2xl font-bold">Услуги</h2>
      <p className="mt-2 text-white/70">Основные направления работы ООО «ТТС».</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((x) => (
          <div key={x.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="font-semibold">{x.title}</div>
            <div className="mt-2 text-sm text-white/70">{x.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
