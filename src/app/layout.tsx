import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ВПР Биология 7 класс — Интерактивный тренажёр",
  description: "Бесплатный интерактивный тренажёр для подготовки к ВПР по биологии за 7 класс. 3 варианта по 19 заданий, соответствуют КИМ 2026 и ФГОС ООО.",
  keywords: ["ВПР", "биология", "7 класс", "тренажёр", "подготовка", "тест", "КИМ", "ФГОС", "ФИОКО", "учеба", "школа"],
  authors: [{ name: "Учитель биологии" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "ВПР Биология 7 класс — Интерактивный тренажёр",
    description: "Бесплатный интерактивный тренажёр для подготовки к ВПР по биологии за 7 класс. 3 варианта по 19 заданий.",
    url: "https://vpr-biology-trainer.vercel.app",
    siteName: "ВПР Биология 7 класс",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "ВПР Биология 7 класс — Интерактивный тренажёр",
    description: "Бесплатный интерактивный тренажёр для подготовки к ВПР по биологии за 7 класс.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
