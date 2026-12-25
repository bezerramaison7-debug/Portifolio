import test from "node:test";
import assert from "node:assert/strict";
import { xpDoProjeto, calcularHabilidades, calcularNivel, calcularConquistas, filtrarProjetos } from "../site/js/xp.js";

const regras = { xpPorTamanho: { P: 100, M: 200, G: 400 }, pesoPorTag: { DEV: 1, EST: 0.5, IA: 0.25 }, metaPorHabilidade: 400, xpPorNivel: 300 };
const projetos = [
  { id: "a", tag: "DEV", tamanho: "G", visibilidade: "publico", tecnologias: ["Python", "SQL"] },
  { id: "b", tag: "IA", tamanho: "G", visibilidade: "privado", tecnologias: ["Python"] },
];
const ramos = [{ ramo: "Backend", habilidades: ["Python", "SQL", "Go"] }];
const habilidades = calcularHabilidades(ramos, projetos, regras);

test("XP combina tamanho e autoria", () => {
  assert.equal(xpDoProjeto(projetos[0], regras), 400);
  assert.equal(xpDoProjeto(projetos[1], regras), 100);
});
test("habilidade soma os projetos, para em 100% e começa em 0%", () => {
  const [python, , go] = habilidades;
  assert.equal(python.xp, 500);
  assert.equal(python.porcentagem, 100);
  assert.deepEqual(python.origem.map((o) => o.projeto.id), ["a", "b"]);
  assert.equal(go.porcentagem, 0);
});
test("nível avança a cada faixa de XP", () => {
  assert.deepEqual(calcularNivel(projetos, regras), { nivel: 2, xpTotal: 500, faltam: 100, porcentagem: 67 });
  assert.equal(calcularNivel([], regras).nivel, 1);
});
test("conquista mede cada tipo de regra", () => {
  const c = (regra) => calcularConquistas([{ regra }], projetos, habilidades)[0];
  assert.equal(c({ tipo: "tag", valor: "DEV", alvo: 1 }).liberada, true);
  assert.equal(c({ tipo: "projetos", valores: ["a", "z"], alvo: 2 }).atual, 1);
  assert.equal(c({ tipo: "tecnologias", valores: ["Go"], alvo: 1 }).liberada, false);
  assert.equal(c({ tipo: "variedade", alvo: 2 }).liberada, true);
  assert.equal(c({ tipo: "porcentagem", alvo: 50 }).atual, 50);
});
test("filtros se combinam", () => {
  assert.equal(filtrarProjetos(projetos).length, 2);
  assert.deepEqual(filtrarProjetos(projetos, { habilidade: "Python", visibilidade: "privado" }).map((p) => p.id), ["b"]);
  assert.equal(filtrarProjetos(projetos, { tag: "DEV", visibilidade: "privado" }).length, 0);
});
