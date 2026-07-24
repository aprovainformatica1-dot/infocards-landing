import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InfoCards — Informática para Concursos em Mapas Mentais",
  description:
    "Domine Informática para concursos públicos com mapas mentais objetivos, área de membros organizada por módulos e revisão rápida antes da prova. Acesso imediato.",
  keywords: [
    "informática para concursos",
    "mapas mentais concurso",
    "informática concurso público",
    "InfoCards",
    "revisão de informática",
  ],
  openGraph: {
    title: "InfoCards — Informática para Concursos em Mapas Mentais",
    description:
      "Mapas mentais objetivos para você memorizar informática de vez e chegar seguro no dia da prova.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${inter.variable} ${jbMono.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
