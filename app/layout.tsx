import "./globals.css";
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "ООО «ТТС» — грузовые перевозки и аренда спецтехники (Тюмень)",
  description:
    "Грузовые перевозки, аренда спецтехники, работы на объекте. Собственный парк, договор, соблюдение сроков. Тюмень.",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
