import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INPACTO Social Media | Estratégia, criatividade e resultados",
  description:
    "Estratégia, criatividade e resultados para a sua marca. Conheça as soluções de redes sociais, conteúdo, fotografia e marketing digital da INPACTO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
