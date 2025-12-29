export default function TrustBlock() {
  const facts = [
    { title: "Основана в 2013", text: "Работаем стабильно и долгосрочно." },
    { title: "Прозрачная структура", text: "Понятное управление и собственники." },
    { title: "Умеренная судебная активность", text: "Требует контроля обязательств." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 mt-14">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-bold">Надёжность</h2>
        <p className="mt-2 text-white/70">
          По вашей информации: риски неисполнения обязательств, признаки «однодневки» и налоговые риски — отсутствуют.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="font-semibold">{f.title}</div>
              <div className="mt-2 text-sm text-white/70">{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
