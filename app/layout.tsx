import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Baskervville } from "next/font/google";  // 👈 Añade esto
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// 👇 Añade la configuración de Baskervville
const baskervville = Baskervville({
  variable: "--font-baskervville",
  subsets: ["latin"],
  weight: ["400", "700"],  // pesos normal y negrita
  style: ["normal", "italic"],  // estilos normal e itálica
});

export const metadata: Metadata = {
  title: "Elementales",
  description: "Taller de criaturas mitológicas hechas a mano",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="es" 
      className={`${inter.variable} ${playfair.variable} ${baskervville.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}