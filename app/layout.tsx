import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Grostoli da Rua | Receita Caseira — Bento Gonçalves",
  description:
    "Grostoli seco e fofinho feitos com receita caseira em Bento Gonçalves. Encomendas: (54) 99145-3889.",
  openGraph: {
    title: "Grostoli da Rua",
    description: "Receita caseira · Bento Gonçalves",
    images: ["/logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-brown">{children}</body>
    </html>
  );
}
