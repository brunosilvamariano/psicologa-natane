# Hero Editorial Fluid

Primeiro Hero oficial da base premium.

## Arquivos

- `css/sections/hero.css` — composição, responsividade e estados visuais.
- `js/sections/hero.js` — entrada e parallax sutil usando o GSAP/ScrollTrigger local.
- `assets/images/hero/hero-editorial.webp` — imagem WebP 1600 × 1800 (8:9).
- `assets/icons/hero/` — ícones exclusivos do componente.
- `data/pages/home.json` — conteúdo estruturado do Hero para futura integração com engine JSON.

## Direção

- Editorial + Fluid.
- Texto sempre fora da fotografia principal para preservar legibilidade.
- Recorte orgânico criado por CSS, sem alterar a imagem original.
- Sem CDN externo.


### Bézier Responsivo v8
A curva não é rasterizada na imagem. Ela é a camada `.hero-editorial__fluid-glass`, criada em CSS e animada pelo `hero.js`, preservando a fotografia original e permitindo ajustes por projeto.
