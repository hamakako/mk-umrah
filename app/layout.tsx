import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const uniSirwanNoor = localFont({
  src: [
    {
      path: "./fonts/UniSIRWAN-Noor-Light.ttf",
      weight: "300",
      style: "normal"
    },
    {
      path: "./fonts/UniSIRWAN-Noor-Regular.ttf",
      weight: "400",
      style: "normal"
    },
    {
      path: "./fonts/UniSIRWAN-Noor-Bold.ttf",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-unisirwan-noor",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Umrah Step by Step Guide | MK Business and Travel",
  description: "فێرکاری تەواوی عەمرە هەنگاو بە هەنگاو بە زمانی کوردی سۆرانی.",
  icons: {
    icon: "/mk-logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ckb" dir="rtl" data-scroll-behavior="smooth">
      <body className={`${uniSirwanNoor.variable} font-size-normal`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
