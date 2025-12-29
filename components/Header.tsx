import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

const PHONE = "+7 922 480-09-90";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-16 overflow-hidden rounded-lg border border-white/10 bg-white/5">
              <Image
                src="/logo.png"
                alt="ООО «ТТС»"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold">ООО «ТТС»</div>
              <div className="text-xs text-white/60">Тюмень • перевозки • спецтехника</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
            <a href="/#services" className="hover:text-white">Услуги</a>
            <a href="/#tech" className="hover:text-white">Техника</a>
            <a href="/#about" className="hover:text-white">О компании</a>
            <a href="/#contacts" className="hover:text-white">Контакты</a>
          </nav>

          <div className="flex items-center gap-2">
            <a className="btn btn-secondary hidden md:inline-flex" href={`tel:${PHONE.replace(/\s/g, "")}`}>
              Позвонить
            </a>
            <a className="btn btn-primary" href="/#request">
              Оставить заявку
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
