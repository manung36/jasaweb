import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jasa Development Aplikasi Web | Solusi Digital Terbaik",
  description: "Jasa pembuatan aplikasi web profesional: Peminjaman Ruangan, SI Tugas Akhir, PPDB, Company Profile, dan Portfolio. Hubungi kami via WhatsApp!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
