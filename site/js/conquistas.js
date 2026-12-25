import { el } from "./dom.js";

export function mostrarConquistas(conquistas) {
  document.getElementById("lista-conquistas").append(
    ...conquistas.map((c) =>
      el("li", { class: c.liberada ? "liberada" : "" },
        el("span", { class: "medalha", "aria-hidden": "true" }, c.liberada ? "✓" : ""),
        el("div", {},
          el("h3", {}, c.nome),
          el("p", {}, c.descricao),
          el("p", { class: "progresso" }, c.liberada ? "Liberada" : `Progresso: ${c.atual} de ${c.alvo}`)))
    )
  );
}
