import type { Metadata } from "next";
import "./globals.css";
import BaseballFlight from "@/components/BaseballFlight";

export const metadata: Metadata = {
  title: "Beisebol & Softbol Brasil | Encontre seu time",
  description: "Diretório nacional de equipes de beisebol e softbol. Encontre times por estado, cidade ou perto de você.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <BaseballFlight />
        {children}
      </body>
    </html>
  );
}
