# Deploy na Vercel

Como o projeto não tem build, a Vercel o serve como site estático.

## Primeira publicação

1. Suba o repositório no GitHub.
2. Na Vercel: **Add New > Project** e importe o repositório.
3. Em **Framework Preset** deixe **Other**.
4. Deixe **Build Command** e **Output Directory** vazios (a raiz é publicada).
5. Clique em **Deploy**.

Cada push na `main` vira produção; cada branch/PR gera um preview.

## Pela CLI (opcional)

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # produção
```

## O que o `vercel.json` faz

- `cleanUrls: true`: `/sobre.html` passa a ser `/sobre` (e `/sobre.html` redireciona).
- `trailingSlash: false`: sem barra final nas URLs.
- Cabeçalhos de segurança básicos.
- Cache de 1 ano para `/assets/` (use nomes novos ao trocar um arquivo, ex.: `logo-v2.svg`).

## Domínio próprio

1. Project > **Settings > Domains** e adicione o domínio.
2. Configure o DNS conforme indicado (registro A ou CNAME).
3. Atualize `canonical`, `og:url`, `robots.txt` e `sitemap.xml` com o domínio final.

## Página 404

A Vercel serve automaticamente o `404.html` da raiz para rotas inexistentes.

## Dicas

- Teste o preview no celular antes de promover.
- Rode o checklist de `docs/CHECKLIST-LIGHTHOUSE.md` na URL de preview.
