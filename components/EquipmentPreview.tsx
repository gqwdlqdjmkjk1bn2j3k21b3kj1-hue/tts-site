export default function EquipmentPreview() {
  const items = ["Самосвалы", "Экскаваторы", "Катки"];

  return (
    <section className="mx-auto max-w-7xl px-6 mt-14">
      <h2 className="text-2xl font-bold">Техника</h2>
      <p className="mt-2 text-white/70">Собственный парк техники, работаем без посредников.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <div key={t} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-semibold">{t}</div>
            <div className="mt-2 text-sm text-white/70">
              Уточним наличие и подберём под задачу.
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
