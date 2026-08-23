# Arquitetura

A base é deliberadamente pequena.

1. `index.html`: SEO/head reutilizável e uma área de body vazia para composição exclusiva.
2. `css/base`: somente fundação visual universal.
3. `data`: conteúdo/configuração em JSON.
4. `vendor`: dependências locais reutilizáveis.
5. `js`: sem scripts estruturais pré-prontos.

Não crie `hero.css`, `header.js` ou componentes universais antes de um projeto realmente precisar deles.
