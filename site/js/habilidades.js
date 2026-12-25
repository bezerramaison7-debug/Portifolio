import { el, selo } from "./dom.js";

export function mostrarHabilidades(habilidades, regras, filtrarPorHabilidade) {
  const ramos = document.getElementById("ramos");
  const detalhe = document.getElementById("detalhe");
  const botoes = new Map();

  document.getElementById("regra-xp").textContent =
    `Cada projeto dá XP às tecnologias que usa, e código autoral vale mais que código feito por IA. A meta é ${regras.metaPorHabilidade} XP por habilidade. Escolha uma para ver de onde vem o número.`;

  function selecionar(h) {
    for (const [nome, botao] of botoes) botao.setAttribute("aria-pressed", String(nome === h.nome));
    detalhe.replaceChildren(
      el("h3", {}, h.nome),
      el("p", { class: "detalhe-numero" }, el("strong", {}, `${h.porcentagem}%`), ` ${h.xp} de ${regras.metaPorHabilidade} XP`),
      ...(h.origem.length
        ? [
            el("ul", {}, h.origem.map(({ projeto, xp }) =>
              el("li", {}, el("span", {}, projeto.nome), selo(projeto.tag, regras), el("b", {}, `+${xp}`)))),
            el("button", { class: "botao secundario", type: "button", onclick: () => filtrarPorHabilidade(h.nome) }, `Ver projetos com ${h.nome}`),
          ]
        : [el("p", {}, "Bloqueada: ainda não há projeto publicado aqui com esta tecnologia.")])
    );
  }

  for (const ramo of new Set(habilidades.map((h) => h.ramo))) {
    const doRamo = habilidades.filter((h) => h.ramo === ramo).sort((a, b) => b.xp - a.xp);
    ramos.append(
      el("div", { class: "ramo" },
        el("h3", {}, ramo),
        el("div", { class: "trilha" }, doRamo.map((h) => {
          const botao = el("button", { type: "button", class: `no${h.xp ? "" : " bloqueado"}`, "aria-pressed": "false", onclick: () => selecionar(h) },
            el("span", { class: "hex", "--alvo": h.porcentagem }, el("span", {}, `${h.porcentagem}%`)),
            el("span", { class: "no-nome" }, h.nome));
          botoes.set(h.nome, botao);
          return botao;
        })))
    );
  }
  selecionar(habilidades.reduce((maior, h) => (h.xp > maior.xp ? h : maior)));
}
