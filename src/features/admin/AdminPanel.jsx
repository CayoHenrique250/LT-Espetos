import React from 'react';

export default function AdminPanel(props) {
  const { Receipt, TrendingUp, Users, altoContraste, dadosSemana, formatarMoeda, tema } = props;
  return (
    <div
                    role="tabpanel"
                    aria-label="Painel administrativo"
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-bold">
                      Resumo dos Últimos 7 Dias
                    </h3>
    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className={`rounded-2xl p-5 ${tema.bgCard}`}>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-semibold ${tema.textoSuave}`}>
                            Faturamento da Semana
                          </span>
                          <TrendingUp className="w-5 h-5 text-[#9A1C1C]" aria-hidden="true" />
                        </div>
                        <p className="text-2xl font-extrabold font-mono mt-2">
                          {formatarMoeda(dadosSemana.faturamentoTotal)}
                        </p>
                      </div>
    
                      <div className={`rounded-2xl p-5 ${tema.bgCard}`}>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-semibold ${tema.textoSuave}`}>
                            Pedidos Finalizados
                          </span>
                          <Users className="w-5 h-5 text-[#C26D1F]" aria-hidden="true" />
                        </div>
                        <p className="text-2xl font-extrabold font-mono mt-2">
                          {dadosSemana.totalPedidos}
                        </p>
                      </div>
    
                      <div className={`rounded-2xl p-5 ${tema.bgCard}`}>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-semibold ${tema.textoSuave}`}>
                            Ticket Médio
                          </span>
                          <Receipt className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                        </div>
                        <p className="text-2xl font-extrabold font-mono mt-2">
                          {formatarMoeda(dadosSemana.ticketMedio)}
                        </p>
                      </div>
                    </div>
    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className={`lg:col-span-7 rounded-2xl p-5 space-y-4 ${tema.bgCard}`}>
                        <h4 className="font-bold text-lg">
                          Mais Vendidos na Semana
                        </h4>
                        {dadosSemana.rankingProdutos.length === 0 ? (
                          <p className={`text-sm ${tema.textoSuave}`}>
                            Nenhuma venda finalizada nos últimos 7 dias.
                          </p>
                        ) : (
                          <>
                            <div className="space-y-3" aria-hidden="true">
                              {dadosSemana.rankingProdutos.map((item) => {
                                const largura = Math.round(
                                  (item.quantidade / dadosSemana.maxQtd) * 100
                                );
                                return (
                                  <div key={item.nome} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                      <span className="font-semibold">{item.nome}</span>
                                      <span className="font-mono font-bold">
                                        {item.quantidade} un. ({formatarMoeda(item.faturamento)})
                                      </span>
                                    </div>
                                    <div className="w-full h-3 rounded-full bg-stone-200 overflow-hidden">
                                      <div
                                        className={
                                          altoContraste
                                            ? 'h-full bg-yellow-400'
                                            : 'h-full bg-[#9A1C1C]'
                                        }
                                        style={{ width: `${largura}%` }}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
    
                            <table className="sr-only">
                              <caption>Produtos mais vendidos nos últimos 7 dias</caption>
                              <thead>
                                <tr>
                                  <th>Produto</th>
                                  <th>Quantidade</th>
                                  <th>Faturamento</th>
                                </tr>
                              </thead>
                              <tbody>
                                {dadosSemana.rankingProdutos.map((item) => (
                                  <tr key={item.nome}>
                                    <td>{item.nome}</td>
                                    <td>{item.quantidade}</td>
                                    <td>{formatarMoeda(item.faturamento)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </>
                        )}
                      </div>
    
                      <div className={`lg:col-span-5 rounded-2xl p-5 space-y-4 ${tema.bgCard}`}>
                        <h4 className="font-bold text-lg">Por Forma de Pagamento</h4>
                        <ul className="divide-y divide-current/10 text-sm">
                          {dadosSemana.pagamentos.map((pg) => (
                            <li
                              key={pg.forma}
                              className="py-3 flex items-center justify-between"
                            >
                              <div>
                                <p className="font-bold">{pg.forma}</p>
                                <p className={`text-xs ${tema.textoSuave}`}>
                                  {pg.quantidade} pagamento(s)
                                </p>
                              </div>
                              <span className="font-mono font-bold text-base">
                                {formatarMoeda(pg.total)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
  );
}
