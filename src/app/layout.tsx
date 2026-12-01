import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Andressa Staut | Psicoterapia para adultos neurodivergentes";
const description =
  "Psicoterapia online para adultos neurodivergentes com Andressa Staut. Psicologia analítica e escuta neuroafirmativa.";
export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Andressa Staut" }],
  icons: {
    icon: "/images/staut/symbol.svg",
  },
  openGraph: {
    title,
    description,
    locale: "pt_BR",
    type: "website",
    siteName: "Andressa Staut — Psicologia",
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
