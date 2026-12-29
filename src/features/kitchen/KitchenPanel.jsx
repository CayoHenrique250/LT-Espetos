import React from 'react';

export default function KitchenPanel(props) {
  const { Clock, agora, avancarStatusPedido, calcularTempoDecorrido, formatarHora, pedidos, tema } = props;
  return (
    <div role="tabpanel" aria-label="Pedidos da cozinha">
                    <h3 className="text-xl font-bold mb-4">
                      Fila da Cozinha (mais antigo para o mais recente)
                    </h3>
                    {pedidos.length === 0 ? (
                      <div className={`rounded-2xl p-10 text-center ${tema.bgCard}`}>
                        <p className="font-semibold">
                          Nenhum pedido pendente na fila no momento.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {pedidos.map((pedido, index) => (
                          <article
                            key={pedido.id}
                            className={`rounded-2xl p-5 flex flex-col justify-between gap-4 ${tema.bgCard}`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between border-b border-current/10 pb-2">
                                <span className="font-extrabold text-lg">
                                  Mesa {pedido.mesa}
                                </span>
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                    pedido.status === 'Pendente'
                                      ? 'bg-red-100 text-red-900'
                                      : pedido.status === 'Em Preparo'
                                      ? 'bg-amber-100 text-amber-900'
                                      : 'bg-emerald-100 text-emerald-900'
                                  }`}
                                >
                                  {pedido.status}
                                </span>
                              </div>
    
                              <div
                                className={`text-xs flex justify-between ${tema.textoSuave}`}
                              >
                                <span>Fila: #{index + 1}</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                  {formatarHora(pedido.criadoEm)} (
                                  {calcularTempoDecorrido(pedido.criadoEm, agora)})
                                </span>
                              </div>
    
                              <p className="text-sm">
                                <strong>Cliente:</strong> {pedido.clienteNome}
                              </p>
    
                              <ul className="space-y-2 text-sm border-t border-current/10 pt-2">
                                {(pedido.itens || []).map((item, idx) => (
                                  <li key={idx} className="space-y-0.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span>
                                        <strong>{item.quantidade}x</strong> {item.nome}
                                      </span>
                                      {item.versao && (
                                        <span
                                          className={`px-2 py-0.5 rounded text-xs font-extrabold uppercase ${
                                            item.versao === 'Completo'
                                              ? 'bg-[#9A1C1C] text-white'
                                              : 'bg-[#181412] text-white'
                                          }`}
                                        >
                                          {item.versao}
                                        </span>
                                      )}
                                    </div>
                                    {item.resumoAcompanhamentos && (
                                      <p className={`text-xs ${tema.textoSuave}`}>
                                        {item.resumoAcompanhamentos}
                                      </p>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
    
                            {pedido.status !== 'Pronto' ? (
                              <button
                                type="button"
                                onClick={() => avancarStatusPedido(pedido)}
                                className={`w-full py-2.5 px-4 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                              >
                                {pedido.status === 'Pendente'
                                  ? 'Iniciar Preparo'
                                  : 'Marcar como Pronto'}
                              </button>
                            ) : (
                              <div className="w-full py-2 px-4 rounded-lg text-sm font-bold text-center bg-emerald-100 text-emerald-950">
                                Pronto para servir
                              </div>
                            )}
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
  );
}
