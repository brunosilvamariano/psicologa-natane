import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Dante Voss | Personal Trainer";
const description =
  "Treinamento personalizado com Dante Voss. Técnica, progressão e acompanhamento para construir força e consistência na sua rotina.";
export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Dante Voss" }],
  icons: {
    icon: "/images/dante/favicon.svg",
  },
  openGraph: {
    title,
    description,
    locale: "pt_BR",
    type: "website",
    siteName: "Dante Voss — Personal Trainer",
  },
  twitter: { card: "summary_large_image", title, description },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
