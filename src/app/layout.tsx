import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
const sans = localFont({src:"../../public/fonts/inter-variable.ttf",variable:"--font-elo-sans",weight:"100 900",display:"swap",preload:true,adjustFontFallback:"Arial"});
const accent = localFont({src:"../../public/fonts/courgette-regular.ttf",variable:"--font-elo-accent",weight:"400",display:"swap",preload:true,adjustFontFallback:"Times New Roman"});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://psicologaflaviaoliveira.vercel.app';
const title = 'Flávia Oliveira | Psicóloga online e em Joinville';
const description = 'Psicoterapia para adultos com Flávia Oliveira, CRP 12/17845. Especialista em Terapia Cognitivo-Comportamental. Atendimento online e em Joinville.';
export const metadata: Metadata = {metadataBase:new URL(siteUrl),title,description,alternates:{canonical:'/'},icons:{icon:'/brand/favicon.svg'},openGraph:{title,description,url:siteUrl,locale:'pt_BR',type:'website',siteName:'Psicóloga Flávia Oliveira',images:[{url:new URL('/images/share-flavia-v1.jpg',siteUrl).toString(),width:3840,height:1778,alt:'Flávia Oliveira — Psicóloga clínica',type:'image/jpeg'}]},twitter:{card:'summary_large_image',title,description,images:[new URL('/images/share-flavia-v1.jpg',siteUrl).toString()]}};
const profile = {'@context':'https://schema.org','@type':'Person',name:'Flávia Oliveira',jobTitle:'Psicóloga clínica',url:siteUrl,telephone:'+55-47-99632-2523',email:'contato@psicologaflaviaoliveira.com.br',sameAs:['https://www.instagram.com/psi.flaviaoliveira/'],hasCredential:{'@type':'EducationalOccupationalCredential',name:'Registro profissional de psicologia',identifier:'CRP 12/17845'},knowsAbout:['Terapia Cognitivo-Comportamental','Psicoterapia para adultos','Dependência Química','Psicopatologia']};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="pt-BR" className={`${sans.variable} ${accent.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile).replace(/</g,"\\u003c")}}/>{children}</body></html>}
