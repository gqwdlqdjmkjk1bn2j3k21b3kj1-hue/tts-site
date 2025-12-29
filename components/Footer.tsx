import Container from "./Container";

const PHONE = "+7 922 480-09-90";
const EMAIL = "andrei.tmn@mail.ru";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/25">
      <Container>
        <div className="grid gap-8 py-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-extrabold">ООО «ТТС»</div>
            <div className="mt-2 text-sm text-white/65">
              Грузовые перевозки и аренда спецтехники. Тюмень.
            </div>
          </div>

          <div>
            <div className="text-sm font-bold">Контакты</div>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <div>Телефон: <a className="text-white hover:underline" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></div>
              <div>Почта: <a className="text-white hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
              <div>Город: Тюмень</div>
            </div>
          </div>

          <div>
            <div className="text-sm font-bold">Навигация</div>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <a className="block hover:text-white" href="/#services">Услуги</a>
              <a className="block hover:text-white" href="/#tech">Техника</a>
              <a className="block hover:text-white" href="/#about">О компании</a>
              <a className="block hover:text-white" href="/#contacts">Контакты</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-xs text-white/55">
          © {new Date().getFullYear()} ООО «ТТС». Все права защищены.
        </div>
      </Container>
    </footer>
  );
}
