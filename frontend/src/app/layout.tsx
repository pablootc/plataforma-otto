import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mi Primer Robot | Innova UTEM Renca",
  description: "Acercando la tecnología y la robótica a los niños de Renca. Un programa de Innova UTEM para fomentar la educación STEAM, la creatividad y el futuro digital.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className={`antialiased bg-utem-gray text-utem-dark`}>
        {children}
      </body>
    </html>
  );
}
