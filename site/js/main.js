import { calcularHabilidades, calcularNivel, calcularConquistas } from "./xp.js";
import { mostrarFicha, mostrarContato } from "./ficha.js";
import { mostrarHabilidades } from "./habilidades.js";
import { mostrarProjetos } from "./projetos.js";
import { mostrarConquistas } from "./conquistas.js";
import { el, linkExterno } from "./dom.js";

async function lerDados(nome) {
  const resposta = await fetch(`dados/${nome}.json`);
  if (!resposta.ok) throw new Error(`dados/${nome}.json respondeu ${resposta.status}`);
  return resposta.json();
}

try {
  const [perfil, regras, ramos, projetos, conquistas] = await Promise.all(
    ["perfil", "regras", "habilidades", "projetos", "conquistas"].map(lerDados)
  );
  const habilidades = calcularHabilidades(ramos, projetos, regras);

  mostrarFicha(perfil, calcularNivel(projetos, regras));
  const { filtrarPorHabilidade } = mostrarProjetos(projetos, regras, perfil);
  mostrarHabilidades(habilidades, regras, filtrarPorHabilidade);
  mostrarConquistas(calcularConquistas(conquistas, projetos, habilidades));
  mostrarContato(perfil);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} catch (erro) {
  console.error(erro);
  document.getElementById("conteudo").replaceChildren(
    el("p", { class: "aviso" }, "Os projetos não carregaram. Recarregue a página ou veja tudo no ",
      linkExterno("https://github.com/bezerramaison7-debug", "meu GitHub"), ".")
  );
}
