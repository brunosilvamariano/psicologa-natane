# Retratos transparentes — 8 de dezembro de 2026

Gerados com a ferramenta integrada image_gen em modo de edição a partir das duas capturas fornecidas pelo usuário. Fundos, textos, controles e objetos externos removidos. Os arquivos anteriores não foram substituídos no disco.

- `hero-cutout-v2.png`: 1076 × 1462, RGBA, primeira foto em pé no hero.
- `about-cutout-v2.png`: 1199 × 1312, RGBA, segunda foto sentada no Sobre.

Os dois possuem alfa real entre 0 e 255. Dimensões e pontos de referência dos rostos estão em `src/features/elo/portraits.ts`, compartilhados com `Page.tsx` e `FaceTravel.tsx`. O mecanismo da animação continua usando o rosto do hero no início, trocando para o rosto da foto do Sobre e terminando no retrato fixo.

## Prompt — hero

Use case: background-extraction, identity-preserve. Edit target: the attached photo screenshot. Extract ONLY the standing woman in white blazer, black blouse, black belted skirt. Produce a photorealistic PNG cutout on genuinely transparent alpha background. Preserve her exact facial identity, expression, hair, natural skin texture, body proportions, clothing, pose and existing photographic lighting. Do NOT beautify, redesign, or invent another face. Remove the room, text, UI controls, dots and all other background. Keep the visible hands and garment to original bottom crop, no new limbs. Center the isolated person on a tightly framed portrait canvas with a small clear margin around hair and arms. High quality fine hair edges, no halo, no shadow painted on background. This is a website hero asset; retain the source woman faithfully.

## Prompt — Sobre

Use case: background-extraction, identity-preserve. Edit target: attached screenshot. Extract ONLY the seated woman with beige short-sleeved ribbed top, dark hair and her folded forearms. Produce a photorealistic PNG cutout on genuinely transparent alpha background. Preserve exact facial identity, smile, hair, skin, body proportions, clothing, arm pose and natural photographic light. Do NOT beautify or redesign the face. Remove office wall, blinds, desk, notebooks, books, plants, all text and screenshot UI. Keep her forearms including the natural bottom edge where they rested on the desk; do not invent hands or lower body. Center the woman in a tight portrait canvas with small clear margin around hair and elbows. Clean realistic hair and fabric edges without white halo; no background shadow. Asset for About section of a website and face transition; faithfully preserve source woman.
