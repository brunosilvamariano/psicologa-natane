# Marquee Editorial

Faixa de transição posicionada entre o Hero e a seção Sobre.

## Arquivos
- `css/sections/marquee.css`
- `js/sections/marquee.js`
- conteúdo em `data/pages/home.json`

## Direção visual
- fundo gelo muito claro;
- tipografia Manrope/Inter via tokens do framework;
- palavras sólidas alternadas com outline;
- pequeno spark azul como separador;
- movimento contínuo, lento e sem CDN;
- aceleração temporária ao scroll com GSAP local.

## Acessibilidade
O primeiro grupo contém o conteúdo semântico. O segundo grupo é apenas uma cópia visual e usa `aria-hidden="true"`. Em `prefers-reduced-motion`, o movimento é pausado.
