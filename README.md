# Portfólio de Maison Bezerra

Site em formato de ficha de personagem: cada projeto dá XP às tecnologias que usa, e as porcentagens saem desse cálculo.

**Endereço:** https://bezerramaison7-debug.github.io/Portifolio/

Feito com HTML, CSS e JavaScript puros, sem build e sem dependências. Eu defini a ideia e os requisitos. A IA arquitetou e programou.

## Rodar no computador

```bash
npm start
```

Abra http://localhost:8000. Para conferir as regras e os dados:

```bash
npm test
```

## O que editar

| Quero mudar | Arquivo |
|---|---|
| Projetos | `site/dados/projetos.json` |
| Nome, resumo e links | `site/dados/perfil.json` |
| Tecnologias da árvore | `site/dados/habilidades.json` |
| Pesos, metas e níveis | `site/dados/regras.json` |
| Conquistas | `site/dados/conquistas.json` |
| Cores e fontes | início de `site/css/base.css` |

## Adicionar um projeto

1. Coloque as imagens em `site/midia/meu-projeto/`, de preferência em WebP com 1280 px de largura.
2. Acrescente um item em `site/dados/projetos.json`:

```json
{
  "id": "meu-projeto",
  "nome": "Meu projeto",
  "tag": "DEV",
  "tamanho": "M",
  "visibilidade": "publico",
  "repo": "https://github.com/bezerramaison7-debug/meu-projeto",
  "resumo": "O que ele faz, em uma frase.",
  "tecnologias": ["Python"],
  "imagens": [{ "src": "midia/meu-projeto/1.webp", "alt": "Descrição da tela" }]
}
```

- `tag`: `DEV`, `HIB`, `EST` ou `IA`. `tamanho`: `P`, `M` ou `G`.
- Projeto privado usa `"visibilidade": "privado"` e não tem `repo`. O teste falha se tiver.
- Para vídeo, salve `demo.mp4` e `demo.webm` na pasta e inclua `"video": "midia/meu-projeto/demo"`.
- Sem imagem, use `"codigo": { "arquivo": "app.py", "texto": "..." }`.
- `"destaque": true` deixa o cartão largo.

3. Rode `npm test` e envie para a `main`. O GitHub testa e publica.

## Como o XP funciona

`XP do projeto = tamanho × peso da autoria`

| Tamanho | XP | | Autoria | Peso |
|---|---|---|---|---|
| P | 100 | | DEV | 1 |
| M | 200 | | HIB | 0,7 |
| G | 400 | | EST | 0,5 |
| | | | IA | 0,25 |

Cada tecnologia do projeto recebe esse XP. Com 800 XP, ela chega a 100%.

## Licenças

As fontes Chakra Petch e Atkinson Hyperlegible têm as licenças em `site/fontes/`.
