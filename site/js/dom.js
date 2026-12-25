/**
 * Cria um elemento. Textos entram como texto puro, nunca como HTML.
 * el("a", { href: "#", class: "botao", onclick: fn }, "Abrir")
 */
export function el(nome, atributos = {}, ...filhos) {
  const no = document.createElement(nome);
  for (const [chave, valor] of Object.entries(atributos)) {
    if (valor === false || valor == null) continue;
    if (chave.startsWith("on")) no.addEventListener(chave.slice(2), valor);
    else if (chave.startsWith("--")) no.style.setProperty(chave, valor);
    else no.setAttribute(chave, valor === true ? "" : valor);
  }
  no.append(...filhos.flat().filter((f) => f != null && f !== false));
  return no;
}

export const linkExterno = (href, texto, classe) =>
  el("a", { href, class: classe, target: "_blank", rel: "noopener" }, texto);

export const selo = (tag, regras) =>
  el("span", { class: `selo selo-${tag}`, title: regras.tags[tag].descricao }, regras.tags[tag].nome);
