# Próximos passos

Uma tarefa por dia, cada uma vira um commit pequeno. Sugestão: abra o Copilot Chat, cole a tarefa e revise o diff antes de commitar.

1. **Favicon completo**: gerar `favicon.ico`, `apple-touch-icon.png` (180x180) e referenciar no `<head>`.
2. **Botão de tema claro/escuro**: alternar `data-theme` no `<html>` e salvar em `localStorage`; ajustar `theme.css` para respeitar o atributo.
3. **Imagem hero otimizada**: adicionar uma imagem WebP com `width`/`height`, `fetchpriority="high"` e `alt`.
4. **Seção de depoimentos**: três cards com nome, cargo e texto, reutilizando `.card`.
5. **Seção de preços**: três planos em grid, com o plano do meio destacado.
6. **FAQ acessível**: usar `<details>/<summary>` com estilo coerente com o tema.
7. **Link ativo na navegação**: marcar `aria-current` conforme a seção visível (IntersectionObserver).
8. **Animação de entrada leve**: fade-in com CSS e `prefers-reduced-motion` respeitado.
9. **Botão WhatsApp**: link `https://wa.me/55...` fixo no canto, acessível e sem JS.
10. **Dados estruturados**: adicionar JSON-LD (`Organization` ou `LocalBusiness`) no `index.html`.
11. **Open Graph de verdade**: criar `assets/og.png` (1200x630) e completar `og:image` e `twitter:card`.
12. **Página de política de privacidade**: `privacidade.html` com texto base e entrada no sitemap.
13. **Script de verificação de tamanho**: `scripts/size.sh` que falha se o CSS/JS passar de um limite.
14. **Preload da fonte (opcional)**: se usar fonte própria, `woff2` local, `preload` e `font-display: swap`.
15. **Impressão**: `@media print` simples (esconder nav, mostrar URLs dos links).
16. **Formulário com honeypot**: campo oculto anti-spam e mensagem de erro por campo.
17. **Exemplo de blog estático**: `blog/index.html` e um post de exemplo, com links no sitemap.
18. **Badge de CI no README**: adicionar o badge do workflow e a nota de como usar como template.
19. **Lighthouse CI (opcional)**: workflow separado que roda Lighthouse no preview e comenta a nota.
20. **Revisão final de acessibilidade**: passar o axe DevTools e corrigir o que aparecer.
