import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Живаго — территория фитнеса в Новосибирске",
  description:
    "Живаго — уютная фитнес-студия в Новосибирске: джампинг, аэробика, стретчинг, персональные тренировки, женский зал и онлайн-запись.",
  openGraph: {
    title: "Живаго — территория фитнеса в Новосибирске",
    description:
      "Женская фитнес-студия рядом с метро «Речной вокзал»: джампинг, стретчинг, персональные и групповые тренировки.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
