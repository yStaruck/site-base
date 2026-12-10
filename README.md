# site-base

Ponto de partida **leve** para os sites que vou construir: HTML, CSS e JavaScript puros, **sem etapa de build**, sem dependências.

## O que vem pronto

- Landing page responsiva (hero, recursos, contato, rodapé)
- Tema por variáveis CSS (`css/theme.css`), com modo escuro automático
- Navegação acessível (skip link, `aria-expanded`, foco visível, menu mobile)
- Seção de contato com formulário simples
- Módulo JS pequeno (`js/main.js`) com menu e utilidades
- Página 404, `robots.txt` e `sitemap.xml` de exemplo
- Checklist de Lighthouse/desempenho em `docs/`
- Configuração de deploy na Vercel (`vercel.json` com URLs limpas)

## Estrutura

```
site-base/
├── index.html
├── 404.html
├── css/
│   ├── theme.css      # variáveis (cores, fontes, espaçamentos)
│   └── base.css       # reset + componentes
├── js/
│   └── main.js        # módulo ES, sem dependências
├── assets/            # imagens, ícones
├── robots.txt
├── sitemap.xml
├── vercel.json
└── docs/
```

## Como usar

1. Use este repositório como template (botão "Use this template") ou copie a pasta.
2. Edite as cores em `css/theme.css`.
3. Troque textos, título, `<meta>` e URLs em `index.html`, `robots.txt` e `sitemap.xml`.
4. Abra `index.html` no navegador, ou sirva localmente:

```bash
python -m http.server 8080
```

5. Publique (veja `docs/DEPLOY-VERCEL.md`).

## Princípios

- Sem build, sem framework: abre e funciona.
- Imagens otimizadas, JS mínimo, fontes do sistema por padrão.
- Acessibilidade primeiro (contraste, teclado, semântica).

## Licença

MIT. Veja [LICENSE](LICENSE).
