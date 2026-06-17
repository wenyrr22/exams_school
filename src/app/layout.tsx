import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Репетиторский центр — Подготовка к ЕГЭ и ОГЭ",
  description:
    "Эффективная подготовка к ЕГЭ и ОГЭ с личным планом обучения. Запишитесь на пробный урок бесплатно!",
  openGraph: {
    title: "Репетиторский центр — Подготовка к ЕГЭ и ОГЭ",
    description:
      "Эффективная подготовка к ЕГЭ и ОГЭ с личным планом обучения.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
