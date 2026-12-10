# Checklist de desempenho e Lighthouse

Rode o Lighthouse no Chrome (DevTools > Lighthouse) em modo **mobile** e em janela anônima. Meta: **90+** em todas as categorias.

## Desempenho

- [ ] Imagens em WebP/AVIF, com `width` e `height` definidos (evita CLS)
- [ ] `loading="lazy"` em imagens abaixo da dobra; **nunca** na imagem principal (LCP)
- [ ] Imagem do LCP com `fetchpriority="high"`
- [ ] Fontes do sistema, ou no máximo 1 família com `font-display: swap`
- [ ] Sem bibliotecas JS desnecessárias; scripts com `type="module"` ou `defer`
- [ ] CSS crítico pequeno (o projeto inteiro deve ficar abaixo de ~30 KB)
- [ ] Sem scripts de terceiros bloqueantes (analytics com `async`)
- [ ] Compressão (gzip/brotli) ativa: a Vercel faz isso automaticamente
- [ ] Cache longo para `/assets/` (veja `vercel.json`)

## Acessibilidade

- [ ] Um único `<h1>` e hierarquia de títulos sem saltos
- [ ] `alt` em todas as imagens (vazio se decorativa)
- [ ] Contraste mínimo 4.5:1 para texto normal
- [ ] Tudo acessível por teclado, com foco visível
- [ ] `lang="pt-BR"` no `<html>`
- [ ] Campos de formulário com `<label>` associado
- [ ] Skip link funcionando

## Boas práticas

- [ ] HTTPS ativo (automático na Vercel)
- [ ] Sem erros no console
- [ ] Imagens com proporção correta (sem esticar)
- [ ] Página 404 personalizada

## SEO

- [ ] `<title>` único e descritivo (até ~60 caracteres)
- [ ] `<meta name="description">` (até ~160 caracteres)
- [ ] `<link rel="canonical">` correto
- [ ] Open Graph preenchido
- [ ] `robots.txt` e `sitemap.xml` com o domínio real
- [ ] Texto de links descritivo (evite "clique aqui")

## Como medir

1. Lighthouse no DevTools (mobile, throttling padrão).
2. PageSpeed Insights com a URL publicada: <https://pagespeed.web.dev/>.
3. Anote as notas no PR ou no `CHANGELOG.md` quando houver mudança relevante.
