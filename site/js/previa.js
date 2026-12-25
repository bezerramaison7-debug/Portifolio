import { criarVideo } from "./projetos.js";
import { el, linkExterno, selo } from "./dom.js";

const janela = document.getElementById("previa");
janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });
janela.addEventListener("close", () => janela.replaceChildren()); // também para o vídeo

/** Lista única de itens da galeria: vídeo primeiro, depois imagens ou código. */
function itensDe(projeto) {
  const itens = [];
  if (projeto.video)
    itens.push({ rotulo: "Vídeo", criar: () => criarVideo(projeto.video, { controls: true, autoplay: true, muted: true, poster: projeto.imagens[0].src, "aria-label": `Demonstração de ${projeto.nome}` }) });
  for (const imagem of projeto.imagens ?? [])
    itens.push({ rotulo: imagem.alt, miniatura: imagem.src, criar: () => el("img", { src: imagem.src, alt: imagem.alt }) });
  if (projeto.codigo)
    itens.push({ rotulo: projeto.codigo.arquivo, criar: () => el("pre", { class: "codigo", tabindex: "0" }, el("code", {}, projeto.codigo.texto)) });
  return itens;
}

export function abrirPrevia(projeto, regras, perfil) {
  const itens = itensDe(projeto);
  const palco = el("div", { class: "palco" });
  const legenda = el("p", { class: "legenda", "aria-live": "polite" });
  const miniaturas = itens.map((item, i) =>
    el("button", { type: "button", "aria-label": item.rotulo, onclick: () => mostrar(i) },
      item.miniatura ? el("img", { src: item.miniatura, alt: "" }) : item.rotulo));

  function mostrar(i) {
    palco.replaceChildren(itens[i].criar());
    legenda.textContent = itens[i].rotulo === "Vídeo" ? "Demonstração com dados fictícios" : itens[i].rotulo;
    miniaturas.forEach((m, j) => m.setAttribute("aria-current", String(i === j)));
  }

  janela.replaceChildren(
    el("div", { class: "previa-topo" },
      el("h2", { id: "previa-titulo" }, projeto.nome), selo(projeto.tag, regras),
      el("button", { type: "button", class: "fechar", onclick: () => janela.close(), "aria-label": "Fechar prévia" }, "✕")),
    palco, legenda,
    itens.length > 1 ? el("div", { class: "miniaturas" }, miniaturas) : "",
    el("p", {}, projeto.resumo),
    el("p", { class: "autoria" }, regras.tags[projeto.tag].descricao),
    el("div", { class: "acoes" },
      projeto.visibilidade === "publico"
        ? linkExterno(projeto.repo, "Abrir no GitHub", "botao")
        : el("a", { class: "botao", href: `mailto:${perfil.links.email}?subject=${encodeURIComponent(`Apresentação do projeto ${projeto.nome}`)}` }, "Pedir apresentação"))
  );
  mostrar(0);
  janela.showModal();
}
