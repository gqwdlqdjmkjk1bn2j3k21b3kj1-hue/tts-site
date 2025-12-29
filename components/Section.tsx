import Container from "./Container";

export default function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-14">
      <Container>
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
          {subtitle ? <p className="mt-2 text-white/70">{subtitle}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
