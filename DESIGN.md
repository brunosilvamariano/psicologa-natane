# Elo — direção visual

Uma marca de demonstração adaptável a consultorias, serviços criativos, profissionais independentes e negócios de atendimento humano. Ao adaptar, reescrever as ofertas e os textos para o negócio real.

- Base gelo, azul vivo, coral e lavanda, com texto grafite.
- Inter variável local para leitura e Courgette local para acentos editoriais.
- Sombras amplas, difusas, cantos arredondados e luz suave nas superfícies são o padrão. Só mudar se solicitado.
- Nada de métricas, clientes ou depoimentos inventados.
- GSAP e ScrollTrigger instalados pelo npm. Entradas suaves, sem bloquear rolagem; respeitar redução de movimento.
- Header, hero, about, marquee, serviços, FAQ, contato, footer e contato flutuante.
- Conteúdo principal em `src/features/elo/Page.tsx`, comportamento em `Experience.tsx`, estilos em `elo.css`.
- O WhatsApp usa o contato fornecido pelo usuário: +55 47 99159-7258.

- Ao alterar altura ou remover detalhes, preservar a largura contida do hero (24 px de cada lado no desktop e 12 px no mobile), seus cantos arredondados e sua sombra. Não ampliar a largura sem pedido explícito. Reavaliar a composição inteira após cada ajuste.
- O hero não deve ter sombra externa nem borda decorativa. Preservar as sombras nos cards e demais superfícies.
- Fundo do hero igual ao fundo da página (--paper), sem radial ou degradê azulado. Manter a largura contida do conteúdo.
- Radial do hero: luz azul e lavanda muito difusa atrás do retrato, transparente nas bordas e integrada ao fundo --paper; nunca criar uma faixa com bordas visíveis.
- Retrato no hero à frente de um painel independente azul/lavanda com cantos arredondados, sombra difusa e leve inclinação; cabeça ultrapassa a moldura, sem alterar o tamanho do hero.
- Ajuste do retrato: fundo colorido integrado ao topo e à lateral da área visual, com dissolução suave; não usar placa inclinada, moldura ou sombra de painel.
- O fundo do retrato deve alcançar a borda direita da tela, sem arredondamento. Preservar a grade e as margens do conteúdo, sem ampliar a largura do texto.
- Estado atual aprovado pelo último pedido: hero com fundo uniforme --paper, sem radial, degradê ou painel atrás do retrato. Preservar margens, altura e posição do conteúdo.
- CTAs: acabamento em relevo suave, com luz superior e sombra inferior difusa; preenchimento horizontal em azul/lavanda, sem dimensões fixas que cortem textos; foco visível, toque e redução de movimento suportados.
- Todo CTA de contato deve usar o ícone de WhatsApp integrado ao círculo à direita, com símbolo entre 17 e 18 px, e abrir +55 47 99159-7258. Setas ficam reservadas aos links de navegação. Preservar relevo branco e borda azul animada.
- Analisar sempre a composição e a responsividade antes de alterar um elemento. Redes sociais são apoio: divisória curta difusa, legenda discreta, ícones de peso óptico equilibrado, áreas de toque de 40 px e foco visível, sem competir com o CTA principal.
- Header em dois estados: pílula flutuante no hero; depois dele, fundo quase até as margens, topo em 0, somente cantos inferiores arredondados. Conteúdo interno nunca ultrapassa a largura do hero; transição suave e movimento reduzido respeitado.
- Serviços no mobile: empilhamento sticky com recuo suave em escala e brilho entre 1 e .95. Ativar apenas com altura suficiente (700 px) e sem movimento reduzido; telas baixas usam fluxo normal para manter CTAs acessíveis. Separador difuso entre topo e conteúdo dos cards.
- Sobre: retrato menor sobre painel quadrado (sem cantos arredondados) com degradê suave (azul, pêssego e lavanda); cabeça ultrapassa o topo do painel e o corpo é recortado na base. Instagram e Facebook ficam sobre a linha esquerda do painel. Curvas coral desenhadas à mão no espaço entre o retrato e o texto, na altura do parágrafo de abertura, animadas ao entrar na tela (respeitando redução de movimento). Sem ponto azul, anel coral ou selo flutuante.
- Avaliações: o card do Google fica fixo à esquerda e os relatos passam em carrossel contínuo, deslizando para baixo do card do Google e sumindo ao entrar nele. Sem troca automática: a troca é manual, pelos pontos e por arraste, sem setas; com redução de movimento a troca é instantânea. No card do Google, o link inferior é "Traçar minha rota". Sem faixa de endereço e sem nota de referência abaixo.
- Avaliações (fundo e título): seção noturna premium (azul-marinho profundo) com auroras difusas nas cores do Google nos cantos, brilho azul no topo, grade de pontos que some nas bordas e grão sutil. Linha curta com as quatro cores acima do selo; título claro com "ser compartilhadas" em degradê azul, lilás e verde. Título, apoio e selo centralizados em coluna. Cards brancos com sombra profunda; o card do Google tem um halo azul. Bordas superior e inferior onduladas por máscara, deixando ver as seções vizinhas.
- Header com faixa de status: abaixo da pílula (sem alterá-la), uma segunda linha com "Joinville | hora real UTC-3" à esquerda, ponto verde pulsante + "Agenda disponível · Agendar próxima sessão" (WhatsApp) ao centro e o tempo atual de Joinville à direita (Open-Meteo, atualizado a cada 15 min; se falhar, some). No mobile mostra só cidade, hora, "Agendar próxima sessão" e temperatura. Componente em `HeaderStatus.tsx`.
- Hero sem ondas: na base, uma faixa em movimento de ponta a ponta da tela, cantos superiores arredondados, degradê do azul-noite ao azul-claro, texto em maiúsculas monoespaçado com ✦ entre as palavras (Escuta de verdade, 2026, Elo, Boas conexões, Joinville, Novas possibilidades). Pausa ao passar o mouse e para com redução de movimento. A faixa de status do header tem a linha inferior em azul-claro; a parte atrás da pílula continua branca.
- Possibilidades: fundo claro como o hero (--paper com luz azul e lavanda difusa e grade de pontos sutil); título escuro com destaque azul. Cards brancos, todos com o mesmo azul de destaque, imagem no topo (provisória: `about-desk.jpg` nos três, enquadrada à esquerda, ao centro e à direita), véu azul, selo da etapa em fonte monoespaçada, número 01/02/03 e ícone em círculo branco sobre a foto. Zoom suave da foto ao passar o mouse. Trocar pelas imagens reais de cada serviço.
- Rosto em viagem: a logo do header fica como sempre. Com a rolagem, um reflexo do rosto do hero se solta da foto (a foto do hero continua no lugar) e flutua a partir do ponto onde estava, com opacidade de 32% para não tirar a atenção. Ao passar por trás dos cards de serviços (34% a 50% do caminho), troca para o rosto do "Nosso olhar"; cresce e, nos últimos 15%, volta à opacidade total ao se encaixar exatamente no retrato. Passa POR TRÁS do conteúdo (camadas: fundos → rosto z 2 → conteúdo z 3+ → header). Sem animação com redução de movimento. Componente em `FaceTravel.tsx`; rosto nas duas fotos, trecho da troca e opacidade ajustáveis no topo do arquivo.

## Tipografia e leitura

A escala comum fica em `src/features/elo/typography.css`, importado depois de `elo.css`. Usar os tokens `--type-hero`, `--type-section`, `--type-card`, `--type-body`, `--type-small` e `--type-marquee` para novas áreas. Texto principal em 1 rem/400, títulos e ações em 600, apoio em .875 rem. Inter é a fonte funcional; Courgette fica nos destaques dos títulos. As duas faixas compartilham a mesma linguagem e oferecem pausa. Consulte `docs/AUDITORIA-TIPOGRAFIA.md` para critérios e evidências.

## Estado atual — simplificação solicitada

- Cabeçalho somente com cidade, hora e agendamento, sem previsão nem integração meteorológica.
- Faixas sem controle visível de pausa; continuar respeitando movimento reduzido.
- Serviços como cards brancos de catálogo: foto limpa no topo, identificação abaixo, título, descrição e ação discreta. Sem selos ou ícone sobre a foto.
- Mobile em coluna normal, sem stack, sticky, troca ou bloqueio de cards; `ServiceStack.tsx` foi removido.

## Serviços — direção editorial atual

Sem numeração nos serviços. A seção usa uma fotografia única na lateral e três blocos tipográficos separados por linhas, sem caixas, sombras, selos ou fotos repetidas. No celular, foto e serviços seguem em coluna. Os links de contato são discretos, com sublinhado e WhatsApp. A superfície de leitura é opaca para a animação do retrato não atravessar os textos. Preservar esta composição e não reintroduzir números decorativos.
