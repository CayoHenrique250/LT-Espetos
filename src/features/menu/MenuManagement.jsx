import React from 'react';

export default function MenuManagement(props) {
  const { Edit3, ImageIcon, Plus, Trash2, abrirModalEditarProduto, abrirModalNovoProduto, altoContraste, formatarMoeda, produtos, setModalConfirmarExclusao, tema } = props;
  return (
    <div role="tabpanel" aria-label="Gestão de cardápio">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <h3 className="text-xl font-bold">
                        Itens Cadastrados ({produtos.length})
                      </h3>
                      <button
                        type="button"
                        onClick={abrirModalNovoProduto}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Novo Produto</span>
                      </button>
                    </div>
    
                    <div className="overflow-x-auto rounded-2xl border border-current/15">
                      <table className="w-full text-left text-sm">
                        <thead
                          className={
                            altoContraste
                              ? 'bg-yellow-400 text-black'
                              : 'bg-[#F2E9DA] text-[#181412]'
                          }
                        >
                          <tr>
                            <th className="p-3 font-bold">Produto</th>
                            <th className="p-3 font-bold">Grupo</th>
                            <th className="p-3 font-bold">Tipo</th>
                            <th className="p-3 font-bold">Valores</th>
                            <th className="p-3 font-bold text-right">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-current/10">
                          {produtos.map((prod) => (
                            <tr key={prod.id}>
                              <td className="p-3">
                                <div className="flex items-center gap-3">
                                  {prod.imagem ? (
                                    <img
                                      src={prod.imagem}
                                      alt=""
                                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                                    />
                                  ) : (
                                    <div className="w-10 h-10 rounded-lg bg-[#241E1B] flex items-center justify-center shrink-0">
                                      <ImageIcon
                                        className="w-4 h-4 text-[#E5B887]"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  )}
                                  <div>
                                    <p className="font-bold">{prod.nome}</p>
                                    <p className={`text-xs ${tema.textoSuave}`}>
                                      {prod.descricao}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3">{prod.grupo}</td>
                              <td className="p-3">
                                {prod.tipoProduto === 'composto'
                                  ? 'Composto (Simples / Completo)'
                                  : 'Produto Único'}
                              </td>
                              <td className="p-3 font-mono font-bold text-xs">
                                {prod.tipoProduto === 'composto' ? (
                                  <div>
                                    <div>Simples: {formatarMoeda(prod.precoSimples)}</div>
                                    <div>Completo: {formatarMoeda(prod.precoCompleto)}</div>
                                  </div>
                                ) : (
                                  formatarMoeda(prod.preco)
                                )}
                              </td>
                              <td className="p-3 text-right">
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => abrirModalEditarProduto(prod)}
                                    aria-label={`Editar ${prod.nome}`}
                                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs ${tema.botaoSecundario}`}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Editar</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setModalConfirmarExclusao(prod)}
                                    aria-label={`Remover ${prod.nome}`}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-red-100 text-red-900 hover:bg-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Remover</span>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
  );
}
