<div align="center">

# 🏰 site-base

**Base leve para sites: HTML, CSS e JS puros, sem build.**

<sub>HTML · CSS · JavaScript · Vercel · parte do [grimório do staruck](https://github.com/yStaruck)</sub>

[![CI](https://github.com/yStaruck/site-base/actions/workflows/ci.yml/badge.svg)](https://github.com/yStaruck/site-base/actions/workflows/ci.yml) ![HTML](https://img.shields.io/badge/HTML5-puro-e34f26?style=flat-square&logo=html5&logoColor=white&labelColor=1a1030) ![CSS](https://img.shields.io/badge/CSS3-vari%C3%A1veis-1572b6?style=flat-square&logo=css3&logoColor=white&labelColor=1a1030) ![JS](https://img.shields.io/badge/JS-sem%20depend%C3%AAncias-f7df1e?style=flat-square&logo=javascript&logoColor=black&labelColor=1a1030) ![Licença](https://img.shields.io/badge/licen%C3%A7a-todos%20os%20direitos%20reservados-8b5cf6?style=flat-square&labelColor=1a1030)

</div>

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

1. Copie a pasta para o novo projeto (uso pessoal do autor).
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

**Todos os direitos reservados.** O código está aberto para consulta e portfólio, mas não pode ser copiado, usado ou redistribuído sem autorização. Veja [LICENSE](LICENSE).

---

<div align="center"><sub>✦ feito por <a href="https://github.com/yStaruck">Germano Staruck</a> · o Mago do Código ✦</sub></div>
