import Section from "@/components/Section";
import CTAForm from "@/components/CTAForm";

const phone = "+7 922 480-09-90";
const email = "andrei.tmn@mail.ru";

export default function DocumentsPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Документы и тендеры</h1>
        <p className="mt-3 max-w-3xl text-zinc-200">
          Раздел для закупок и проверки контрагента. По запросу предоставим пакет документов и информацию по условиям
          работы.
        </p>
      </div>

      <Section title="Что можем подготовить" subtitle="Список можно адаптировать под ваши стандартные документы.">
        <ul className="grid gap-3 md:grid-cols-2">
          {[
            "Реквизиты и карточка организации",
            "Учредительные документы (по запросу)",
            "Договор/типовые условия",
            "Закрывающие документы",
          ].map((x) => (
            <li key={x} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-zinc-100">
              {x}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <CTAForm toEmail={email} phone={phone} presetTopic="Запрос документов/тендер" />
        </div>
      </Section>
    </div>
  );
}
