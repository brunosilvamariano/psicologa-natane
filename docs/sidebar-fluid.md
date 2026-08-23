# Sidebar Fluid Premium

Componente criado a partir da direção visual **Fluid** escolhida para o framework.

## Separação de responsabilidades

- `css/components/sidebar.css`: aparência e estados da sidebar.
- `css/layout/app-shell.css`: espaço reservado entre sidebar e conteúdo.
- `js/components/sidebar.js`: recolher/expandir, drawer mobile e item ativo.
- `js/core/app.js`: ponto de entrada global, sem lógica de componente.
- `assets/icons/sidebar/`: ícones SVG locais.
- `data/global/navigation.json`: estrutura de conteúdo pronta para futura integração com o motor JSON.

## Sem CDN

O `index.html` não carrega nenhum recurso externo. GSAP, ScrollTrigger, Lenis, Swiper, SplitType e GLightbox continuam em `vendor/`.

## Observação sobre JSON

O HTML atual mantém a sidebar declarada de forma semântica e funcional mesmo sem servidor. O arquivo `data/global/navigation.json` já documenta a fonte de conteúdo que poderá ser conectada ao motor JSON quando o framework definir a estratégia de renderização.

## Ajustes v5
- O botão mobile alterna entre o ícone de menu e um `X` local ao abrir/fechar o drawer.
- O CTA de WhatsApp abre com uma mensagem profissional pré-preenchida.
