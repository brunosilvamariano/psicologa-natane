# Auditoria de tipografia — 7 de dezembro de 2026

## Escopo e diagnóstico

Site da pasta `natane_psi`. Auditoria dos estilos efetivamente renderizados, do hero ao rodapé, em celular, tablet e desktop. A escala anterior usava etiquetas de 8–11 px, parágrafos de 13–17 px e diferentes regras para títulos equivalentes. No celular de 390 px, os títulos de seção variavam entre aproximadamente 34 e 43 px; as duas faixas também misturavam fontes, pesos e tamanhos.

## Padrão implementado

A fonte Inter variável local atende textos, navegação, botões, etiquetas e faixas. Courgette local fica restrita aos destaques editoriais dos títulos. Logotipos e símbolos decorativos preservam sua identidade.

| Papel | Escala padrão | Peso | Entrelinha |
| --- | --- | --- | --- |
| Título principal do hero | 40–72 px; regra mobile 40–48 px | 600 | 1,10 |
| Títulos de todas as seções | 36–56 px; regra mobile 32–40 px | 600 | 1,16 |
| Títulos de serviços e etapas | 24–30 px | 600 | 1,30 |
| Texto principal, FAQ, listas e botões | 16 px | 400 texto / 600 ações | 1,70 texto / 1,50 ações |
| Abertura da seção sobre | 18 px | 500 | 1,65 |
| Informações auxiliares e etiquetas | 14 px | 400 / 600 etiquetas | 1,50–1,60 |
| Duas faixas em movimento | 16–20 px | 600 | 1,50 |

Os valores em px são equivalências com a configuração padrão de 16 px do navegador. A implementação usa rem e clamp com limites em rem, permitindo aumento pela preferência de tamanho de fonte. No tablet, o hero tem regra própria de 40–56 px para caber na composição de duas colunas.

Texto corrido mantém peso regular. Títulos, perguntas de FAQ, botões e etiquetas usam semibold. Negrito de 700 fica disponível para ênfase semântica pontual; não foi aplicado a parágrafos inteiros. Nomes de autores nas avaliações usam 16 px/600 e títulos de grupos no rodapé usam 14 px/600, pois cumprem papéis auxiliares.

## Ajustes por área

- Hero: título com quebras naturais no celular, entreletras menos apertado, descrição em 16 px e área da foto preservada.
- Seções: todos os h2 usam o mesmo token; serviços e etapas compartilham o token de h3.
- Parágrafos: corpo de texto uniforme, largura de leitura controlada e entrelinha de 1,7.
- Faixas: família, tamanho, peso e espaçamento comuns; fundo escurecido para contraste e controle nativo de pausa das duas animações.
- Cabeçalho: status em duas linhas no celular e CTA redundante oculto no tablet para preservar espaço da navegação.
- Cards, FAQ e avaliações: textos e links maiores, alturas flexíveis e palavras longas com quebra quando necessário.
- Contato: camada escura reforçada sobre a fotografia para reduzir a variação de contraste.
- Rodapé: títulos de grupos com mais contraste, textos auxiliares em 14 px e crédito com quebra de linha.
- Responsividade: camada decorativa do rosto contida horizontalmente; trilhas de grid permitem redução sem ampliar a largura da página.

## Contraste

Cálculo de luminância relativa sRGB dos principais pares definidos em CSS:

| Par | Relação |
| --- | --- |
| Texto secundário #5f6b78 / papel #f7f8fa | 5,12:1 |
| Títulos #253342 / papel #f7f8fa | 12,12:1 |
| Branco / trecho mais claro do CTA #315fe3 | 5,42:1 |
| Texto #f4f7ff / trecho azul da faixa #2449a5 | 7,62:1 |
| Apoio noturno #a9b5d1 / #0a1230 | 8,95:1 |
| Tema azul das avaliações / branco | 6,87:1 |
| Tema verde das avaliações / fundo claro | 4,74:1 |
| Tema amarelo das avaliações / fundo claro | 4,72:1 |

Referência: WCAG 2.2, critérios [1.4.3 — contraste](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [1.4.4 — ampliação](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [1.4.10 — refluxo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [1.4.12 — espaçamento](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) e [2.2.2 — pausa](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).

WCAG não determina um tamanho mínimo universal de 16 px. Os patamares de 16 px para leitura e 14 px para apoio são escolhas de projeto; contraste, ampliação e adaptação são verificados separadamente.

## Verificação de ampliação

Teste temporário com tamanho raiz de 32 px (200%), combinado a entrelinha 1,5, entreletras 0,12 em, entrepalavras 0,16 em e margem após parágrafos de 2 em. As regras temporárias foram removidas após o teste.

- 1440 px: sem excesso horizontal ou cortes detectados nos elementos de texto.
- 390 e 320 px: sem excesso horizontal após corrigir o tamanho mínimo das trilhas do hero e a quebra do crédito.
- Cards de serviços, avaliações e grupos do rodapé: sem conteúdo excedendo a altura de seus contêineres no teste de 320 px.
- Atributos, foco e estados nativos do controle de pausa preservados, sem adicionar JavaScript ao componente.

## Manutenção

`src/features/elo/typography.css` é a fonte de verdade da escala e fica importado depois dos estilos visuais. Alterar seus tokens para ajustes globais. Evitar criar tamanhos isolados para seções novas. `DESIGN.md` e o README apontam para este padrão.

Esta é uma auditoria de tipografia e dos comportamentos de acessibilidade relacionados, não uma certificação de conformidade integral do site. O conteúdo de demonstração, links sociais provisórios e avaliações de terceiros permanecem fora desta alteração.

## Resultado final

- Build de produção compilado com sucesso; página gerada estaticamente.
- `npm run check` e `npm run typecheck` aprovados.
- Build servido e conferido em 320, 390, 768 e 1440 px, sem rolagem horizontal.
- Títulos h2 medidos: todos 32,2752 px em 390 px; todos 41,856 px no tablet de 768 px; todos 53,28 px no desktop de 1440 px.
- Nenhum parágrafo, link, item de lista ou texto auxiliar não decorativo abaixo de 14 px no inventário mobile. Texto de leitura principal em 16 px.
- Controle de pausa marcado: as duas trilhas retornaram `animation-play-state: paused`; desmarcado, retomam o movimento.
- Preferência `prefers-reduced-motion: reduce`: ambas as trilhas retornaram `animation-name: none`, sem excesso horizontal.
- Nenhum erro de console capturado na conferência final do build.
- Revisão React: controle nativo com rótulo associado, sem novo estado cliente ou dependência; fontes locais e sem custo adicional de biblioteca.

## Atualização visual posterior à auditoria

A pedido do cliente, o controle visível de pausa foi removido, assim como a previsão do tempo e sua consulta ao Open-Meteo. A preferência do sistema por movimento reduzido continua respeitada. Os cards de serviços agora usam foto sem selos ou ícone sobreposto, identificação abaixo da foto, fundo branco e sombra discreta, seguindo a referência visual fornecida. No celular, todos permanecem em coluna no fluxo normal; o componente ServiceStack e seu código de fixação foram removidos. As evidências anteriores sobre o botão de pausa descrevem a versão auditada, antes desta solicitação.
