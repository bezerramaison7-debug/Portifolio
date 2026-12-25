// Regras do jogo. Só funções puras: recebem dados e devolvem dados.
// Os números (pesos, tamanhos, metas) ficam em dados/regras.json.

/** XP de um projeto: tamanho multiplicado pelo peso da autoria. */
export function xpDoProjeto(projeto, regras) {
  return Math.round(regras.xpPorTamanho[projeto.tamanho] * regras.pesoPorTag[projeto.tag]);
}

/** Uma entrada por habilidade, com XP, porcentagem e os projetos de origem. */
export function calcularHabilidades(ramos, projetos, regras) {
  return ramos.flatMap(({ ramo, habilidades }) =>
    habilidades.map((nome) => {
      const origem = projetos
        .filter((p) => p.tecnologias.includes(nome))
        .map((projeto) => ({ projeto, xp: xpDoProjeto(projeto, regras) }))
        .sort((a, b) => b.xp - a.xp);
      const xp = origem.reduce((soma, item) => soma + item.xp, 0);
      const porcentagem = Math.min(100, Math.round((xp / regras.metaPorHabilidade) * 100));
      return { nome, ramo, xp, porcentagem, origem };
    })
  );
}

export function calcularNivel(projetos, regras) {
  const xpTotal = projetos.reduce((soma, p) => soma + xpDoProjeto(p, regras), 0);
  const xpNoNivel = xpTotal % regras.xpPorNivel;
  return {
    nivel: Math.floor(xpTotal / regras.xpPorNivel) + 1,
    xpTotal,
    faltam: regras.xpPorNivel - xpNoNivel,
    porcentagem: Math.round((xpNoNivel / regras.xpPorNivel) * 100),
  };
}

// Cada tipo de regra de conquista devolve o progresso atual.
const medidores = {
  tecnologias: (r, { projetos }) => projetos.filter((p) => p.tecnologias.some((t) => r.valores.includes(t))).length,
  projetos: (r, { projetos }) => projetos.filter((p) => r.valores.includes(p.id)).length,
  tag: (r, { projetos }) => projetos.filter((p) => p.tag === r.valor).length,
  variedade: (r, { habilidades }) => habilidades.filter((h) => h.xp > 0).length,
  porcentagem: (r, { habilidades }) => Math.max(0, ...habilidades.map((h) => h.porcentagem)),
};

export function calcularConquistas(conquistas, projetos, habilidades) {
  return conquistas.map((c) => {
    const { tipo, alvo } = c.regra;
    const atual = Math.min(alvo, medidores[tipo](c.regra, { projetos, habilidades }));
    return { ...c, atual, alvo, liberada: atual >= alvo };
  });
}

/** Filtro vazio ("") significa "todos". */
export function filtrarProjetos(projetos, { tag = "", visibilidade = "", habilidade = "" } = {}) {
  return projetos.filter(
    (p) =>
      (!tag || p.tag === tag) &&
      (!visibilidade || p.visibilidade === visibilidade) &&
      (!habilidade || p.tecnologias.includes(habilidade))
  );
}
