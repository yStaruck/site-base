# Instruções para o GitHub Copilot

Projeto: **site-base**
Stack: HTML, CSS e JavaScript puros (sem build)

## Regras gerais

- Responda sempre em **português do Brasil (pt-BR)**.
- Comentários no código podem ser em inglês; documentação e mensagens para o usuário em pt-BR.
- Prefira **mudanças pequenas e focadas**: uma ideia por commit/PR.
- Mantenha tudo **leve**: evite dependências novas sem justificar. Se precisar de uma, explique o custo (tamanho, RAM, tempo de build).
- Não adicione frameworks, bundlers ou abstrações que o projeto ainda não precisa.
- Explique brevemente o "porquê" antes de mudanças grandes.
- Use Conventional Commits em inglês (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`, `test:`).
- Atualize o `CHANGELOG.md` quando a mudança for visível para quem usa o projeto.

## Específico do projeto


- Sem frameworks, bundlers ou npm: HTML/CSS/JS puros.
- Cores, fontes e espaçamentos ficam **somente** em `css/theme.css` (variáveis CSS). Não use valores fixos nos componentes.
- Mantenha acessibilidade: HTML semântico, `label` em campos, foco visível, `aria-*` só quando necessário.
- JavaScript em módulos ES pequenos dentro de `js/`; sem bibliotecas para tarefas simples.
- Imagens com `width`/`height`, `alt` e formatos modernos (WebP/AVIF).
- Texto do site em pt-BR.
- Ao criar páginas novas, inclua-as em `sitemap.xml` e siga o checklist em `docs/CHECKLIST-LIGHTHOUSE.md`.

