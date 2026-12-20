import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ملابس الأطفال | كتالوج الملابس",
  description: "اكتشف أجمل ملابس الأطفال بألوان وموديلات مميزة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}