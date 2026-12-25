import { filtrarProjetos, xpDoProjeto } from "./xp.js";
import { abrirPrevia } from "./previa.js";
import { el, linkExterno, selo } from "./dom.js";

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

function capa(projeto) {
  if (projeto.codigo) return el("pre", { class: "codigo" }, el("code", {}, projeto.codigo.texto));
  return el("img", { src: projeto.imagens[0].src, alt: "", loading: "lazy", width: 1280, height: 800 });
}

/** Toca a demo sobre a capa enquanto o mouse está no cartão. */
function tocarAoPassar(cartao, moldura, video) {
  let player;
  cartao.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || semMovimento.matches) return;
    player ??= criarVideo(video, { muted: true, loop: true, "aria-hidden": "true", tabindex: "-1" });
    player.muted = true;
    moldura.append(player);
    player.play().catch(() => player.remove());
  });
  cartao.addEventListener("pointerleave", () => player?.remove());
}

export const criarVideo = (base, atributos) =>
  el("video", { playsinline: true, ...atributos },
    el("source", { src: `${base}.mp4`, type: "video/mp4" }),
    el("source", { src: `${base}.webm`, type: "video/webm" }));

function cartao(projeto, regras, perfil) {
  const publico = projeto.visibilidade === "publico";
  const abrir = () => abrirPrevia(projeto, regras, perfil);
  const moldura = el("button", { type: "button", class: "moldura", onclick: abrir, "aria-label": `Ver prévia de ${projeto.nome}` },
    capa(projeto),
    projeto.video && el("span", { class: "tem-video" }, "Vídeo"));
  const no = el("article", { class: `cartao${projeto.destaque ? " destaque" : ""}` },
    moldura,
    el("div", { class: "cartao-texto" },
      el("div", { class: "cartao-topo" }, selo(projeto.tag, regras), el("span", { class: "ganho" }, `+${xpDoProjeto(projeto, regras)} XP`)),
      el("h3", {}, projeto.nome),
      el("p", {}, projeto.resumo),
      el("ul", { class: "tecs", "aria-label": "Tecnologias" }, projeto.tecnologias.map((t) => el("li", {}, t))),
      el("div", { class: "acoes" },
        publico
          ? linkExterno(projeto.repo, "Abrir no GitHub", "link")
          : el("span", { class: "privado" }, "Código privado"),
        el("button", { type: "button", class: "link", onclick: abrir }, projeto.video ? "Ver demo" : "Ver prévia"))));
  if (projeto.video) tocarAoPassar(no, moldura, projeto.video);
  return no;
}

export function mostrarProjetos(projetos, regras, perfil) {
  const filtros = document.getElementById("filtros");
  const lista = document.getElementById("lista");
  const contagem = document.getElementById("contagem");
  const cartoes = new Map(projetos.map((p) => [p.id, cartao(p, regras, perfil)]));
  const estado = { tag: "", visibilidade: "", habilidade: "" };

  const mudar = (mudanca) => { Object.assign(estado, mudanca); desenhar(); };
  const limpar = () => mudar({ tag: "", visibilidade: "", habilidade: "" });

  function grupo(rotulo, chave, opcoes) {
    return el("div", { class: "grupo", role: "group", "aria-label": rotulo },
      opcoes.map(([valor, texto]) =>
        el("button", { type: "button", class: valor && chave === "tag" ? `filtro selo-${valor}` : "filtro",
          "aria-pressed": String(estado[chave] === valor), "data-filtro": `${chave}:${valor}`, onclick: () => mudar({ [chave]: valor }) }, texto)));
  }

  function desenhar() {
    const foco = document.activeElement?.dataset?.filtro;
    const usadas = Object.entries(regras.tags).filter(([tag]) => projetos.some((p) => p.tag === tag));
    filtros.replaceChildren(
      grupo("Autoria", "tag", [["", "Todos"], ...usadas.map(([tag, { nome }]) => [tag, nome])]),
      grupo("Código", "visibilidade", [["", "Público e privado"], ["publico", "Público"], ["privado", "Privado"]]),
      ...(estado.habilidade
        ? [el("button", { type: "button", class: "filtro ativo-habilidade", onclick: () => mudar({ habilidade: "" }) }, `${estado.habilidade} ✕`)]
        : []));
    if (foco) filtros.querySelector(`[data-filtro="${foco}"]`)?.focus();

    const visiveis = filtrarProjetos(projetos, estado);
    contagem.textContent = `${visiveis.length} de ${projetos.length} projetos`;
    lista.replaceChildren(...(visiveis.length
      ? visiveis.map((p) => cartoes.get(p.id))
      : [el("p", { class: "vazio" }, "Nenhum projeto combina com esses filtros. ", el("button", { type: "button", class: "link", onclick: limpar }, "Limpar filtros"))]));
  }

  desenhar();
  return {
    filtrarPorHabilidade(habilidade) {
      mudar({ tag: "", visibilidade: "", habilidade });
      document.getElementById("projetos").scrollIntoView({ behavior: semMovimento.matches ? "auto" : "smooth" });
    },
  };
}
