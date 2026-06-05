import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Terapi Menulis Indonesia — Menulis untuk Memulihkan",
  description:
    "Kelas terapi menulis online dan offline untuk membantu Anda memproses emosi, menjernihkan pikiran, dan membangun kebiasaan yang lebih baik. Berbasis di Palembang, melayani seluruh Indonesia.",
  keywords: [
    "terapi menulis",
    "kelas menulis",
    "kesehatan mental",
    "journaling",
    "graphology",
    "menulis tangan",
  ],
  openGraph: {
    title: "Terapi Menulis Indonesia",
    description: "Menulis untuk Memulihkan",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded"
        >
          Langsung ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}