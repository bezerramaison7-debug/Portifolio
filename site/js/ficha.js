import { el, linkExterno } from "./dom.js";

export function mostrarFicha(perfil, nivel) {
  document.getElementById("ficha").append(
    el("div", { class: "ficha-texto" },
      el("h1", {}, perfil.nome),
      el("p", { class: "classe" }, perfil.classe),
      el("p", { class: "resumo" }, perfil.resumo),
      el("div", { class: "acoes" },
        el("a", { class: "botao", href: "#projetos" }, "Ver projetos"),
        linkExterno(perfil.links.github, "GitHub", "botao secundario"),
        linkExterno(perfil.links.linkedin, "LinkedIn", "botao secundario"))),
    el("div", { class: "ficha-status" },
      el("div", { class: "hex hex-nivel", "--alvo": nivel.porcentagem },
        el("div", {}, el("span", {}, "Nível"), el("strong", {}, String(nivel.nivel)))),
      el("p", { class: "xp" }, `${nivel.xpTotal} XP. Faltam ${nivel.faltam} para o nível ${nivel.nivel + 1}.`),
      el("dl", {},
        el("dt", {}, "Missão atual"), el("dd", {}, perfil.objetivo),
        el("dt", {}, "Estudando agora"), el("dd", {}, perfil.estudando)))
  );
}

export function mostrarContato({ links, objetivo }) {
  document.getElementById("contato").append(
    el("h2", { id: "t-contato" }, "Vamos conversar"),
    el("p", {}, `Procuro: ${objetivo.toLowerCase()}. Se quiser ver um projeto privado por dentro, eu apresento em uma chamada.`),
    el("div", { class: "acoes" },
      el("a", { class: "botao", href: `mailto:${links.email}` }, "Enviar e-mail"),
      linkExterno(links.linkedin, "LinkedIn", "botao secundario"),
      linkExterno(links.blog, "Diário de aprendizado", "botao secundario"))
  );
}
