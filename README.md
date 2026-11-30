# Dante Voss — Personal Trainer

Site demonstrativo de personal trainer em Next.js 16, React 19 e TypeScript.

## Executar

```powershell
npm install
npm run dev
```

Acesse http://localhost:3000.

## Validar e gerar produção

```powershell
npm run check
npm run typecheck
npm run build
```

`npm start` inicia a versão de produção depois do build.

## Estrutura

- `src/app/`: página, metadados, estilos globais e página 404.
- `src/features/personal/sections/`: seções do site.
- `src/features/personal/SectionNavigation.tsx`: navegação com compensação da altura real do header.
- `src/features/personal/Interactive.tsx`: animações, cards, avaliações e formulário demonstrativo.
- `src/features/personal/ScrollCardRail.tsx`: carrossel mobile guiado pela rolagem.
- `src/features/personal/DesktopMenu.tsx`: painel de informações de contato.
- `src/features/personal/personal-content.ts`: identidade e textos principais.
- `src/features/personal/social-feed.ts`: dados demonstrativos do feed.
- `src/features/personal/base.css`, `motion.css`, `palette.css`: estrutura visual, movimentos e acabamento.
- `public/images/dante/`: fotografias e identidade visual.
- `public/ui/`: ícones utilizados.
- `public/fonts/`: fontes locais e suas licenças.
- `docs/photo-sources.txt`: origem das fotografias dos perfis de treino.
- `scripts/check-project.mjs`: auditoria de links, arquivos e conteúdo antigo.

## Integrações pendentes

O projeto é uma apresentação fictícia. Os contatos são demonstrativos; o WhatsApp leva à seção de contato até ser informado um número real. O formulário não envia dados. Avaliações e feed são demonstrações; não há integração ativa com Google ou Instagram. Comparações de resultados são ilustrativas.
