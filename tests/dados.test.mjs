// Protege contra erros de digitação nos JSON e contra expor projeto privado.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const ler = (nome) => JSON.parse(readFileSync(new URL(`../site/dados/${nome}.json`, import.meta.url)));
const [projetos, regras, ramos, conquistas] = ["projetos", "regras", "habilidades", "conquistas"].map(ler);
const existe = (caminho) => existsSync(new URL(`../site/${caminho}`, import.meta.url));
const nomes = ramos.flatMap((r) => r.habilidades);

test("ids não se repetem", () => assert.equal(new Set(projetos.map((p) => p.id)).size, projetos.length));

for (const p of projetos) {
  test(`projeto ${p.id}`, () => {
    assert.ok(p.nome && p.resumo, "precisa de nome e resumo");
    assert.ok(p.tag in regras.pesoPorTag, `tag desconhecida: ${p.tag}`);
    assert.ok(p.tamanho in regras.xpPorTamanho, `tamanho desconhecido: ${p.tamanho}`);
    assert.ok(p.tecnologias.length > 0, "precisa de ao menos uma tecnologia");
    for (const t of p.tecnologias) assert.ok(nomes.includes(t), `"${t}" não está em habilidades.json`);
    assert.ok(p.imagens?.length || p.codigo, "precisa de imagens ou código para a prévia");
    for (const i of p.imagens ?? []) {
      assert.ok(existe(i.src), `arquivo ausente: ${i.src}`);
      assert.ok(i.alt, `imagem sem descrição: ${i.src}`);
    }
    if (p.video) for (const ext of ["mp4", "webm"]) assert.ok(existe(`${p.video}.${ext}`), `vídeo ausente: ${p.video}.${ext}`);
    assert.ok(["publico", "privado"].includes(p.visibilidade));
    if (p.visibilidade === "publico") assert.match(p.repo ?? "", /^https:\/\/github\.com\//);
    else assert.ok(!("repo" in p), "projeto privado não pode ter link de repositório");
  });
}

test("conquistas apontam para projetos e habilidades que existem", () => {
  const ids = projetos.map((p) => p.id);
  for (const { nome, regra } of conquistas) {
    if (regra.tipo === "projetos") for (const v of regra.valores) assert.ok(ids.includes(v), `${nome}: ${v}`);
    if (regra.tipo === "tecnologias") for (const v of regra.valores) assert.ok(nomes.includes(v), `${nome}: ${v}`);
  }
});
