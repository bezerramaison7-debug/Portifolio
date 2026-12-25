# Portfólio gamificado: design

**Aprovado em 25/12/2026.**

- **Intenção:** apoiar a busca por estágio ou vaga júnior em backend. A página é a ficha de personagem de um dev, e o XP vem de projetos que existem.
- **Não objetivos:** loja, preços, painel administrativo, tema claro.
- **Seria um fracasso se:** as porcentagens não pudessem ser explicadas, ou um projeto privado expusesse código, preço comercial, link interno ou dado real.
- **Restrições:** tema escuro, GitHub Pages, caminhos relativos (o site vive em `/Portifolio/`).

## Abordagens
1. **HTML, CSS e JS puros com JSON (escolhida):** sem build. Projeto novo é edição de dados.
2. Astro: bons componentes, exige Node e build.
3. React com Vite: popular, pesado para uma página.

## Regras
- XP do projeto = tamanho (P, M, G) × peso da autoria (DEV > HIB > EST > IA).
- Cada tecnologia do projeto recebe o XP dele. Porcentagem = XP da tecnologia ÷ meta, com teto de 100%.
- Os valores ficam em `site/dados/regras.json`.
- Projeto público tem link para o GitHub. Projeto privado tem imagem ou vídeo e nunca tem campo `repo`.
- Conquistas são calculadas, nunca marcadas à mão.
