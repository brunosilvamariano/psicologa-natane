<div align="center">

<img src="assets/images/logo/logo_natane.svg" alt="Natane Gonçalves — Psicóloga Infantil" width="220" />

# natane.com.br
### Site institucional — Natane Gonçalves, Psicóloga Infantil

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![No Framework](https://img.shields.io/badge/No%20Framework-Vanilla-2E7D32?style=for-the-badge)](#)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-6D28D9?style=for-the-badge)](#)
[![SEO Ready](https://img.shields.io/badge/SEO-Otimizado-0EA5E9?style=for-the-badge)](#)
[![LGPD](https://img.shields.io/badge/LGPD-Compat%C3%ADvel-BE185D?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/Licen%C3%A7a-Propriet%C3%A1ria-111827?style=for-the-badge)](./LICENSE)

Desenvolvido por **[Bruno Mariano Silva](https://brunomarianosilva.com.br/)**

</div>

<br>

<p align="center">
  <img src="docs/screenshots/hero-desktop.png" alt="Preview desktop do site natane.com.br" width="100%" />
</p>

<p align="center">
  <img src="docs/screenshots/hero-mobile.png" alt="Preview mobile do site natane.com.br" width="240" />
</p>

<br>

---

## 📋 Sumário

- [1. Visão geral](#1-visão-geral)
- [2. Stack técnica](#2-stack-técnica)
- [3. Estrutura de pastas](#3-estrutura-de-pastas)
- [4. Seções do site](#4-seções-do-site)
- [5. Como editar o conteúdo](#5-como-editar-o-conteúdo)
- [6. SEO e dados estruturados](#6-seo-e-dados-estruturados)
- [7. Performance](#7-performance)
- [8. Histórico técnico](#8-histórico-técnico)
- [9. Publicação / hospedagem](#9-publicação--hospedagem)
- [10. Propriedade intelectual e licenciamento](#10-propriedade-intelectual-e-licenciamento)
- [11. Créditos e suporte](#11-créditos-e-suporte)

---

## 1. Visão geral

<table>
<tr><td><b>Cliente</b></td><td>Natane Karine Kühn Gonçalves — CRP 12/23942</td></tr>
<tr><td><b>Domínio</b></td><td><a href="https://www.natane.com.br">natane.com.br</a></td></tr>
<tr><td><b>Segmento</b></td><td>Psicologia infantil / neuropsicopedagogia</td></tr>
<tr><td><b>Localização</b></td><td>Joinville, Santa Catarina — Brasil</td></tr>
<tr><td><b>Idioma</b></td><td>pt-BR</td></tr>
<tr><td><b>Tipo</b></td><td>Site institucional one-page, 100% estático (HTML/CSS/JS vanilla)</td></tr>
<tr><td><b>Direção de arte</b></td><td>Identidade visual autoral — Fluid</td></tr>
<tr><td><b>Desenvolvedor</b></td><td>Bruno Mariano Silva</td></tr>
</table>

O site foi construído sobre uma base própria (**Premium Foundation v2**), sem frameworks de front-end, priorizando **performance**, **SEO** e uma **direção de arte autoral**.

---

## 2. Stack técnica

| Camada | Tecnologia | Observação |
|---|---|---|
| Estrutura | HTML5 semântico | JSON-LD (`MedicalBusiness`, `FAQPage`) |
| Estilo | CSS3 puro | Mobile-first (`min-width`), BEM, tokens via custom properties, `clamp()` |
| Comportamento | JavaScript vanilla (ES Modules) | Organizado por `core/`, `components/`, `sections/` |
| Animações | GSAP + ScrollTrigger | Local, sem CDN |
| Scroll | Lenis | Smooth scroll |
| Carrossel | Swiper | Slider da seção "Sobre" |
| Lightbox | GLightbox | Galeria de projetos |
| Tipografia animada | Split Type | — |
| Build | **Nenhum** | Sem bundler, sem npm, sem etapa de compilação |

> Todas as bibliotecas de terceiros são versionadas localmente em `vendor/` — **zero dependência de CDN externo**.

---

## 3. Estrutura de pastas

```text
natane_psicologa/
├── index.html                → head completo (SEO/meta/schema) + composição do body
├── LICENSE                   → termos de uso e propriedade intelectual
├── README.md                 → este documento
├── CONTRATO-PRESTACAO-SERVICO.md
├── POLITICA-DE-PRIVACIDADE.md
│
├── css/
│   ├── base/                 → fundação global (reset, variáveis, tipografia, utilitários)
│   ├── layout/                → app-shell (espaçamento sidebar/conteúdo)
│   ├── components/             → sidebar, topbar, whatsapp flutuante, lightbox
│   └── sections/               → hero, marquee, about, services, projects, faq, contact
│
├── js/
│   ├── core/                  → app.js (bootstrap), smooth-scroll, polish-motion
│   ├── components/             → sidebar.js, topbar.js, floating-whatsapp.js
│   └── sections/               → um módulo por seção (hero, about, services, etc.)
│
├── data/
│   ├── global/                 → site.json (dados institucionais), navigation.json (menu/links)
│   └── pages/home.json        → conteúdo textual da página inicial
│
├── assets/
│   ├── images/                  → hero, about, services, projects (todas em WebP)
│   ├── icons/                   → SVGs locais (sidebar, topbar, hero)
│   └── logo/                    → logotipo em SVG (versões completa, ícone e wordmark)
│
├── favicon/                     → pacote completo de favicon (todos os tamanhos + manifest)
├── vendor/                      → bibliotecas de terceiros, versionadas localmente
├── docs/                        → histórico técnico de cada seção/versão + screenshots
├── snippets/                    → biblioteca de referência (não utilizada em produção)
├── scripts/audit-html.py       → auditoria/validação do HTML
├── robots.txt / sitemap.xml    → SEO técnico
└── .editorconfig
```

---

## 4. Seções do site

| # | Seção | Destaques |
|---|---|---|
| 01 | **Sidebar + Topbar** | Navegação fixa fluida, indicador de seção ativa, progresso de scroll |
| 02 | **Hero Editorial** | Abertura com imagem local, motion sutil via GSAP |
| 03 | **Marquee** | Faixa de transição contínua, respeita `prefers-reduced-motion` |
| 04 | **Sobre** | Slider de 3 imagens, contadores animados, storytelling |
| 05 | **Serviços** | Apresentação dos atendimentos oferecidos |
| 06 | **Projetos** | Galeria assimétrica com modal/lightbox de casos |
| 07 | **FAQ** | Perguntas frequentes, também estruturado em Schema.org `FAQPage` |
| 08 | **Contato** | CTA direto para WhatsApp com mensagem pré-preenchida |
| — | **WhatsApp flutuante** | Botão persistente em mobile (some no menu aberto e na seção de contato) |
| — | **Rodapé** | Crédito de desenvolvimento e direitos autorais |

---

## 5. Como editar o conteúdo

A maior parte do conteúdo textual **não precisa de edição direta no HTML** — está centralizado em JSON:

| Arquivo | Conteúdo |
|---|---|
| `data/global/site.json` | Nome do negócio, telefone, WhatsApp, redes sociais, descrição institucional |
| `data/global/navigation.json` | Itens de menu e links do rodapé/redes sociais |
| `data/pages/home.json` | Textos das seções (hero, sobre, serviços, FAQ etc.) |

**Trocar imagens:** substituir o arquivo `.webp` correspondente em `assets/images/` mantendo o mesmo nome, ou atualizar o caminho no JSON/HTML correspondente.

> ⚠️ Alterações estruturais (novas seções, novos componentes) exigem HTML/CSS/JS e não devem ser feitas apenas via JSON.

---

## 6. SEO e dados estruturados

- ✅ Meta tags completas: description, keywords, Open Graph, Twitter Card, canonical.
- ✅ `robots.txt` e `sitemap.xml` configurados.
- ✅ Dados estruturados JSON-LD: `MedicalBusiness` (negócio local) e `FAQPage`.
- ✅ Geo-tags (`geo.region`, `geo.placename`) para relevância local (Joinville/SC).

---

## 7. Performance

- ✅ Todas as imagens em **WebP**.
- ✅ CSS carregado de forma assíncrona onde aplicável.
- ✅ Sem frameworks pesados — apenas as bibliotecas estritamente necessárias, carregadas localmente.
- ✅ Animações respeitam `prefers-reduced-motion`.
- ✅ HTML validado (W3C) — ver `scripts/audit-html.py`.

---

## 8. Histórico técnico

A pasta [`docs/`](./docs) documenta, seção por seção, as decisões de arquitetura e as versões de implementação (ex.: `hero-editorial.md`, `sidebar-fluid.md`, `projects-editorial.md`, `v13.7-refinements.md`, `v13.8-whatsapp-footer.md`, etc.). Consulte esses arquivos para entender o raciocínio por trás de cada componente antes de alterá-lo.

---

## 9. Publicação / hospedagem

O projeto é **100% estático** — não requer servidor de aplicação, banco de dados ou etapa de build. Pode ser publicado em qualquer hospedagem de arquivos estáticos (ex.: hPanel/cPanel, Netlify, Vercel, Cloudflare Pages) apontando o domínio para a pasta raiz deste projeto (onde está o `index.html`).

**Checklist antes de publicar/atualizar em produção:**

- [ ] Conferir dados em `data/global/site.json` (telefone, WhatsApp, redes sociais).
- [ ] Conferir `sitemap.xml` e `robots.txt` com o domínio correto.
- [ ] Testar o CTA de WhatsApp com o número real.
- [ ] Rodar `scripts/audit-html.py` para validar o HTML.
- [ ] Publicar a [`POLITICA-DE-PRIVACIDADE.md`](./POLITICA-DE-PRIVACIDADE.md) como página acessível no site.

---

## 10. Propriedade intelectual e licenciamento

Este projeto é distribuído sob os termos descritos no arquivo [`LICENSE`](./LICENSE) e no [`CONTRATO-PRESTACAO-SERVICO.md`](./CONTRATO-PRESTACAO-SERVICO.md).

Em resumo: o código e a arte visual são de autoria de **Bruno Mariano Silva**; a cliente possui **licença de uso** do site para o próprio negócio, sem direito de revenda, redistribuição ou reaproveitamento do código-fonte/design em outros projetos sem autorização expressa.

---

## 11. Créditos e suporte

<div align="center">

**Desenvolvimento:** Bruno Mariano Silva
🔗 [brunomarianosilva.com.br](https://brunomarianosilva.com.br/)

Para manutenção, novas funcionalidades ou suporte técnico deste site, o contato deve ser feito diretamente com o desenvolvedor responsável pelo projeto.

</div>
