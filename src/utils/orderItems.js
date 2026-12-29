const ORDEM_CATEGORIAS = ['Produtos', 'Bebidas', 'Acompanhamentos'];

/**
 * Consolida os itens de todos os pedidos enviados na comanda.
 * Produtos iguais são somados quando também possuem a mesma versão,
 * acompanhamentos e preço, preservando diferenças reais entre itens.
 */
export function agruparItensPorCategoria(pedidos = []) {
  const categorias = new Map();

  pedidos.forEach((pedido) => {
    (pedido.itens || []).forEach((item) => {
      const grupo = item.grupo || 'Produtos';
      const preco = Number(item.preco) || 0;
      const quantidade = Number(item.quantidade) || 0;
      const identidade = [
        item.id || item.nome || 'item',
        item.versao || '',
        item.resumoAcompanhamentos || '',
        preco.toFixed(2),
      ].join('::');

      if (!categorias.has(grupo)) categorias.set(grupo, new Map());
      const itens = categorias.get(grupo);

      if (!itens.has(identidade)) {
        itens.set(identidade, {
          chave: identidade,
          id: item.id || identidade,
          nome: item.nome || 'Item',
          versao: item.versao || null,
          resumoAcompanhamentos: item.resumoAcompanhamentos || '',
          preco,
          quantidade: 0,
          total: 0,
          grupo,
        });
      }

      const consolidado = itens.get(identidade);
      consolidado.quantidade += quantidade;
      consolidado.total += preco * quantidade;
    });
  });

  return [...categorias.entries()]
    .sort(([grupoA], [grupoB]) => {
      const indiceA = ORDEM_CATEGORIAS.indexOf(grupoA);
      const indiceB = ORDEM_CATEGORIAS.indexOf(grupoB);
      return (indiceA === -1 ? ORDEM_CATEGORIAS.length : indiceA) -
        (indiceB === -1 ? ORDEM_CATEGORIAS.length : indiceB) ||
        grupoA.localeCompare(grupoB, 'pt-BR');
    })
    .map(([grupo, itens]) => ({
      grupo,
      itens: [...itens.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')),
    }));
}


/** Agrupa itens ainda não enviados sem alterar suas chaves locais de edição. */
export function agruparListaPorCategoria(itens = []) {
  const categorias = new Map();
  itens.forEach((item) => {
    const grupo = item.grupo || 'Produtos';
    if (!categorias.has(grupo)) categorias.set(grupo, []);
    categorias.get(grupo).push(item);
  });

  return [...categorias.entries()]
    .sort(([grupoA], [grupoB]) => {
      const indiceA = ORDEM_CATEGORIAS.indexOf(grupoA);
      const indiceB = ORDEM_CATEGORIAS.indexOf(grupoB);
      return (indiceA === -1 ? ORDEM_CATEGORIAS.length : indiceA) -
        (indiceB === -1 ? ORDEM_CATEGORIAS.length : indiceB) ||
        grupoA.localeCompare(grupoB, 'pt-BR');
    })
    .map(([grupo, lista]) => ({ grupo, itens: lista }));
}
