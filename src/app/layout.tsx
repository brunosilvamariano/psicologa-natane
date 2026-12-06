import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
const sans = localFont({src:"../../public/fonts/inter-variable.ttf",variable:"--font-elo-sans",weight:"100 900",display:"swap",preload:true,adjustFontFallback:"Arial"});
const accent = localFont({src:"../../public/fonts/courgette-regular.ttf",variable:"--font-elo-accent",weight:"400",display:"swap",preload:true,adjustFontFallback:"Times New Roman"});
export const metadata: Metadata = {title:"Elo — Boas conexões. Novas possibilidades.",description:"Um olhar atento, uma troca de verdade e um novo jeito de construir o que vem pela frente. Conheça a Elo.",icons:{icon:"/elo.svg"},openGraph:{title:"Elo — Boas conexões. Novas possibilidades.",description:"Um espaço para conectar ideias, pessoas e novos começos.",locale:"pt_BR",type:"website",siteName:"Elo"}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="pt-BR" className={`${sans.variable} ${accent.variable}`}><body>{children}</body></html>}
