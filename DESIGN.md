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

## Serviços — composição atual

Três cards lado a lado no desktop e em coluna no celular. Título antes da foto, imagem compacta, texto com respiro e contato alinhado na base. Sem numeração, sombras ou fixação mobile. Os estilos ficam em `src/features/elo/offers.css`, com classes próprias para evitar interferência das antigas `.service-card`. Preservar a escala de `typography.css`. Conferido em 1440, 390 e 320 px, sem excesso horizontal ou corte de conteúdo. Não enviar alterações ao GitHub sem pedido explícito do usuário.
## Cabeçalho mobile e acabamento dos serviços

No celular, hora/cidade e agendamento compartilham a mesma linha. Abaixo de 375 px, a cidade é omitida para preservar a leitura do link e da hora; com fonte ampliada, o link pode quebrar dentro da própria coluna. O cabeçalho mobile passa ao estado docked após 20 px de rolagem e fica em top:0, sem folga nas laterais. O desktop mantém o gatilho anterior de saída do hero. Regras específicas em `header-mobile.css`.

Cards com categoria, ícone discreto e aba azul via ::before no topo. Ação azul arredondada no padrão dos demais CTAs, com WhatsApp no círculo à direita. Sem números. Manter os três contatos alinhados na base e mobile em coluna normal.

## Psicoterapia — cards circulares com fotos

A seção passa a explicar possibilidades da psicoterapia: Autoconhecimento, Acolhimento e Novos caminhos. Seguir a referência enviada: foto circular maior no topo, corpo com superfície suave, arco azul aberto à direita e CTA de WhatsApp no círculo inferior. Sem numeração e sem ícones no lugar das fotografias. Fotos locais em `images/services/`. Textos acolhedores sem prometer resultados. No desktop, três lado a lado; no celular, coluna simples. Links circulares com área de 64 px e nome acessível específico. `offers.css` concentra o acabamento. Manter somente local até autorização explícita para GitHub.

## Faixas, girassol e avaliações — 8 de dezembro de 2026

- Faixas com texto em 14 px/500 e separador em girassol. `LoopMarquee.tsx` calcula quantas repetições cada metade precisa para cobrir a tela, mantendo duas metades idênticas. Velocidade constante de 32 px/s; deslocamento de exatamente uma metade por ciclo. Sem vazio entre o último e o primeiro item. Respeitar movimento reduzido.
- Girassol vetorial em `Sunflower.tsx` e `public/icons/sunflower.svg`, substituindo a estrela decorativa dos títulos.
- No mobile, textos dos blocos centralizados do desktop passam a alinhar à esquerda: avaliações, cards de psicoterapia e contato. Removido o CTA de voltar ao topo.
- Avaliações em cards escuros com borda translúcida, separador, tema e link de fonte; não atribuir os relatos de demonstração à psicóloga. Preservado o local explícito Shopping Mueller.
- Carrossel usa rolagem nativa com snap, toque, setas e indicadores. Home/End e setas do teclado funcionam; controles ficam desabilitados nos limites. Sem troca automática ou clones escondidos.
- Mobile: sem superfície do resumo Google e sem nota numérica, contagem, parágrafo e ações desse resumo. Manter traço colorido, Google, local e estrelas; título e parágrafo da seção permanecem.
- Desktop: resumo completo com CTA de avaliação espaçoso e ícone que não encolhe.
- Conferido em 1440, 390 e 320 px: sem excesso horizontal; links e conteúdo cabem nos cards. Fontes e intervalos das faixas conferidos: metades maiores que a janela e intervalo zero na emenda. TypeScript e auditoria do projeto aprovados. Regras finais em `polish.css`. Alterações somente locais.

## Refinamento atual — Google e rodapé

A direção mobile é à ESQUERDA (corrige a orientação anterior). Separadores das duas faixas são pequenos traços ondulados vetoriais, não girassóis; girassóis permanecem nos títulos. Removidos do contato a nota “Sem formulários longos” e o selo de localização.

Avaliações claras, inspiradas na leitura do Google: fundo azul muito suave, cards brancos, avatar com inicial, autoria e marca Google; rótulo “Resumo de relato” explicita a natureza dos textos existentes. Sem inventar nomes, datas ou estrelas individuais. Manter o resumo agregado real identificado como Shopping Mueller. Mobile conserva o resumo compacto transparente. Fonte de relato e navegação por toque/setas continuam funcionando.

Rodapé em azul profundo, colunas mais organizadas, contato destacado e redes em links arredondados discretos. Foco claro no fundo escuro. Conferido em 1440, 390 e 320 px: sem excesso horizontal e sem corte nos conteúdos. Tudo somente local.
## Retratos — PNGs e animação

Primeira foto enviada no hero (`images/portraits/hero-cutout-v2.png`); segunda no Sobre (`images/portraits/about-cutout-v2.png`). Ambas em PNG RGBA com transparência real. Recortes produzidos pela ferramenta integrada image_gen, com prompts registrados em `public/images/portraits/README.md`. Manter os arquivos anteriores como alternativa.

`portraits.ts` centraliza fontes, dimensões e referências faciais, usadas tanto pela página quanto pelo FaceTravel. Preservar a saída do rosto do hero, troca entre 34% e 50% do trajeto e encaixe no retrato do Sobre, com a opacidade e as camadas anteriores. O enquadramento novo está em `portraits.css`: cabelo inteiro no desktop e mobile. Conferidos carregamento dos quatro usos das imagens, conclusão da animação e movimento reduzido (camada viajante oculta e retrato fixo visível). Sem envio ao GitHub.

Logo: assinatura vetorial Flávia Oliveira em BrandLogo.tsx, com Inter e Courgette locais, símbolo e curva coral. Arquivo SVG editável em public/brand/flavia-oliveira.svg. Rodapé claro; resumo Google, contato, redes e rótulo da faixa centralizados no celular. CTA das dúvidas segue o botão principal.

Símbolo da assinatura: usa o desenho original enviado em 08/12, incorporado no SVG sem redesenho. O recorte é definido pelo viewport SVG; a origem é raster e permanece limitada à resolução enviada.

Refinamento do símbolo: substituído o recorte raster por curvas Bézier, incluindo a continuidade do traço inferior, para eliminar pixels e emendas na assinatura.

Correção de fidelidade: retiradas as curvas interpretadas. O símbolo e a linha coral agora vêm integralmente da referência, isolados por filtro de cor SVG que elimina fundo e letras neutras. Não se trata de vetorização do original.

Paleta: Cotton #FBF8EE (painéis), Oat Paper #F2E9CF (base), Sage Leaf #7D8F69 (elementos gráficos), Persimmon #C26A4A (acentos), Charcoal Olive #33302A (texto e seção de contato). Ações usam sálvia escuro #48583D; destaque de texto terracota #99482F para contraste. Marcas Google e símbolo original mantêm identidade. Tokens e decisões finais em palette.css.

Correção após revisão: camada da paleta mantém os efeitos e a composição anteriores. Restaurado o gradiente em duas partes do status do cabeçalho, a continuidade entre o fundo externo e interno de Como funciona e a base clara do hero, sem painéis adicionais.

Retratos: fundo do hero igual ao canvas da página para eliminar a emenda vertical. Painel Sobre sem gradiente, borda visível ou sombra; dimensões, posição e animações preservadas.

Sobre: restaurada a superfície visível do card, em sálvia suave, sem degradê rosado; geometria e retrato preservados.

Paleta atual, aprovada em 08/12: usar somente Cotton #FBF8EE, Oat Paper #F2E9CF, Persimmon #C26A4A e Charcoal Olive #33302A como bases. Sálvia removido. Derivações de terracota escuro para ações legíveis. Referência de identidade: psicologaflaviaoliveira.com.br. Alterações estritamente cromáticas; layout, dimensões e animações mantidos.

Conteúdo adaptado do site oficial em 08/12: Flávia Oliveira, CRP 12/17845, TCC, atendimento adulto online, telefone 47 99632-2523 e Instagram psi.flaviaoliveira. Mantida a estrutura e extensão aproximada dos textos; contagens em docs/content-adaptation.json. Cards de avaliações de shopping substituídos por informações factuais do atendimento, sem notas ou depoimentos fictícios. SEO: título, descrição, canonical, Open Graph e dados estruturados Person, sem avaliação agregada.

Avaliações: dados do widget Google do site oficial (snapshot 08/12/2026): nota 5,0, 23 avaliações, três autoras com fotos e datas originais. Último relato abreviado com reticências; origem documentada em docs/reviews-source.json. Não há atualização automática de notas. Ícones Brain, HeartHandshake e Sprout substituem fotos genéricas dos benefícios. Mobile: números preenchem na rolagem natural, sem depender de fixação que falhava em telas baixas. WhatsApp flutuante circular e verde.

Parallax: composição da Flávia limpa por edição de imagem, removendo legendas e controles de vídeo, mantendo a frase do papel amarelo conforme pedido. Arquivo public/images/flavia-parallax-v2.png. CTA Google abreviado para Ver no Google em linha única e estrela no círculo lateral.

Correção visual: a superfície inteira de benefícios cobre o retrato em trânsito, inclusive o espaçamento entre título e cards; elimina a faixa de imagem exposta sem alterar a viagem. Rodapé mobile com logo, descrição e CTA centralizados.

Compartilhamento: imagem fornecida pelo cliente google.jpg, preservada em public/images/share-flavia-v1.jpg e configurada no Open Graph e Twitter Large Image. URLs absolutas no domínio psicologaflaviaoliveira.vercel.app, substituíveis por NEXT_PUBLIC_SITE_URL ao migrar domínio.

Separador entre benefícios e Sobre: linha terracota de 1px com pontas suaves e girassol central, usando o SVG existente; posicionado no limite da seção sem alterar os espaços ou a animação.

Separador corrigido: posicionado inteiramente dentro do limite da seção, preservando o overflow e evitando o corte da metade inferior do girassol.

Separador centralizado no limite exato entre Benefícios e Sobre: elemento de 44px com metade em cada seção e overflow visível, preservando o girassol completo e a cobertura da foto em trânsito.
