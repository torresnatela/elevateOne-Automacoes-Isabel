import type { Metadata, Viewport } from "next";
import { Nunito_Sans, Quicksand } from "next/font/google";
import "./globals.css";

/** A letra do texto, com os seus tamanhos óticos, e a dos títulos, arredondada como a logo da IGF. */
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", axes: ["opsz"] });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });

export const metadata: Metadata = {
  title: "Automações IGF",
  description: "A equipa digital da IGF Contabilidade e Fiscalidade",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6f7" },
    { media: "(prefers-color-scheme: dark)", color: "#141213" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${quicksand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
