import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beisebol & Softbol Brasil | Encontre seu time",
  description: "Diretório nacional de equipes de beisebol e softbol. Encontre times por estado, cidade ou perto de você.",
  icons: {
    icon: "/assets/animacao/Allstars-Links-Logo_768x768.webp",
    shortcut: "/assets/animacao/Allstars-Links-Logo_768x768.webp",
    apple: "/assets/animacao/Allstars-Links-Logo_768x768.webp",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
