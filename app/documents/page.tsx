import Section from "@/components/Section";
import CTAForm from "@/components/CTAForm";

export default function DocumentsPage() {
  return (
    <Section id="documents" title="Документы" subtitle="Реквизиты и документы предоставляются по запросу.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <div className="text-base font-semibold text-white">Запрос документов</div>
          <p className="mt-2 text-sm text-white/70">
            Оставьте заявку — подготовим необходимые документы и отправим удобным способом.
          </p>

          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>• Договор / счет</li>
            <li>• Реквизиты</li>
            <li>• Закрывающие документы</li>
          </ul>
        </div>

        <CTAForm telegramUsername="your_telegram" />
      </div>
    </Section>
  );
}
