import type { Metadata } from "next";
import { Noto_Sans_SC, Pacifico } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_SC({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Ac — 个人作品集",
  description: "Full Stack Developer & Creative Thinker. 少年驰骋的风比黄金珍贵.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSans.variable} ${pacifico.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-warm-cream text-warm-brown dark:bg-warm-dark dark:text-warm-cream-dark font-sans antialiased transition-colors duration-400">
        {children}
      </body>
    </html>
  );
}
