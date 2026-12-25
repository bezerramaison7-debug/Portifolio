# Portfólio: plano de implementação

**Goal:** site estático gamificado no GitHub Pages.
**Architecture:** JSON em `site/dados`, regras puras em `site/js/xp.js`, telas em módulos ES.
**Tech Stack:** HTML, CSS, JavaScript, `node --test`.
**Spec:** `docs/superpowers/specs/2026-12-25-portfolio-design.md`

## Review Focus
- Projeto privado com `repo` preenchido por engano: o teste de dados falha.
- Tecnologia com nome digitado diferente: o teste de dados falha.
- Filtros sem resultado: mensagem com botão para limpar.
- Falha ao carregar os JSON: mensagem com link para o GitHub.
- Celular estreito e movimento reduzido: sem rolagem lateral, sem animação.

## Tasks
- [x] 1. `tests/xp.test.mjs` e `site/js/xp.js`: `xpDoProjeto`, `calcularHabilidades`, `calcularNivel`, `calcularConquistas`, `filtrarProjetos`.
- [x] 2. Dados e mídia, com `tests/dados.test.mjs` validando esquema, arquivos e privacidade.
- [x] 3. Interface: ficha, árvore de habilidades, projetos, janela de prévia, conquistas e contato.
- [x] 4. Publicação por GitHub Actions, com os testes antes do deploy.
- [x] 5. Conferência no navegador em desktop e celular.
