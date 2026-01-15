import type { Metadata } from "next";
import "./globals.css";
import { Inter, Noto_Sans_JP } from "next/font/google";
import ScrollToTop from "./componnts/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "Portfolio | k",
  description: "Web Engineer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body
        className={`
     ${inter.variable}  /* 見出し用 */
    ${noto.variable}
    bg-[rgb(var(--color-bg))]
    text-[rgb(var(--color-text-primary))]
    antialiased
  `}
      >
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
