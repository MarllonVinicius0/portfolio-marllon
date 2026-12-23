import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marllon Vinícius | Desenvolvimento de Software, Dados e Automação",
  description:
    "Portfólio de Marllon Vinícius, com formação em Engenharia de Software pela UFC, experiência em React e Next.js, projetos web reais, dados, automação e pesquisa aplicada.",
  openGraph: {
    title: "Marllon Vinícius | Portfólio profissional",
    description: "Desenvolvimento de software, produtos digitais, dados e automação.",
    type: "website",
    locale: "pt_BR",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
