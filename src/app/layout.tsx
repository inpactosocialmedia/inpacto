import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "INPACTO — Estratégia que gera impacto",
  description:
    "Agência especializada em Social Media, gestão de tráfego pago e estratégias de marketing digital.",
  keywords: ["marketing digital", "social media", "tráfego pago", "estratégia digital", "INPACTO"],
  icons: {
    icon: "/inpacto/assets/icon.ico",
  },
  openGraph: {
    title: "INPACTO — Estratégia que gera impacto",
    description:
      "Estratégia, criatividade e performance para marcas que querem crescer e conquistar espaço.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
