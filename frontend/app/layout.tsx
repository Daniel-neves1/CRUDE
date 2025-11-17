import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Importa o CSS limpo

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CRUD de Notas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      {/* Aplicamos o fundo cinza e a cor do texto direto aqui */}
      <body className={`${inter.className} bg-gray-100 text-gray-900`}>
        {children}
      </body>
    </html>
  );
}