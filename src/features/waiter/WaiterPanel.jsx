import React from 'react';

export default function WaiterPanel(props) {
  const { Banknote, CreditCard, FORMAS_PAGAMENTO, QrCode, TOTAL_MESAS, altoContraste, anunciar, erroPagamento, formaPagamento, formatarMoeda, mesaSelecionadaGarcom, mesas, pedidosDaMesaSelecionada, setErroPagamento, setFormaPagamento, setMesaSelecionadaGarcom, setValorRecebido, solicitarConfirmacaoFechamentoMesa, tema, totalMesaSelecionada, trocoCalculado, valorRecebido } = props;
  return (
    <div
                    role="tabpanel"
                    aria-label="Baixa de pedidos e mesas"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  >
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="text-xl font-bold">
                        Mapa de Mesas (1 a {TOTAL_MESAS})
                      </h3>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {Array.from({ length: TOTAL_MESAS }, (_, idx) => {
                          const num = idx + 1;
                          const infoMesa = mesas[num];
                          const ocupada = infoMesa && infoMesa.status === 'ocupada';
                          const selecionada = mesaSelecionadaGarcom === num;
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() => {
                                setMesaSelecionadaGarcom(num);
                                setErroPagamento('');
                                setValorRecebido('');
                                anunciar(
                                  `Mesa ${num} selecionada. Situação: ${
                                    ocupada ? 'Ocupada' : 'Livre'
                                  }.`
                                );
                              }}
                              aria-pressed={selecionada}
                              className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                                selecionada ? 'ring-2 ring-[#C26D1F]' : ''
                              } ${
                                ocupada
                                  ? altoContraste
                                    ? 'bg-yellow-400 text-black border-yellow-400 font-bold'
                                    : 'bg-[#FDE8E8] border-[#9A1C1C] text-[#7F1515]'
                                  : altoContraste
                                  ? 'bg-black text-white border-white/40'
                                  : 'bg-white border-[#E5DAC8] text-[#181412] hover:bg-[#F2E9DA]'
                              }`}
                            >
                              <span className="text-lg font-extrabold">
                                Mesa {num}
                              </span>
                              <span className="text-xs font-bold uppercase">
                                {ocupada ? 'Ocupada' : 'Livre'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
    
                    <div className="lg:col-span-5">
                      <div className={`rounded-2xl p-5 space-y-4 ${tema.bgCard}`}>
                        <h3 className="text-lg font-bold border-b border-current/10 pb-2">
                          {mesaSelecionadaGarcom
                            ? `Conta da Mesa ${mesaSelecionadaGarcom}`
                            : 'Selecione uma mesa'}
                        </h3>
    
                        {!mesaSelecionadaGarcom ? (
                          <p className={`text-sm ${tema.textoSuave}`}>
                            Selecione uma mesa ocupada para conferir os itens e dar
                            baixa no pagamento.
                          </p>
                        ) : pedidosDaMesaSelecionada.length === 0 ? (
                          <p className={`text-sm ${tema.textoSuave}`}>
                            A Mesa {mesaSelecionadaGarcom} está livre.
                          </p>
                        ) : (
                          <div className="space-y-4">
                            <p className="text-sm">
                              <strong>Cliente:</strong>{' '}
                              {mesas[mesaSelecionadaGarcom]?.clienteNome ||
                                'Não informado'}
                            </p>
    
                            <ul className="divide-y divide-current/10 text-sm max-h-56 overflow-y-auto">
                              {pedidosDaMesaSelecionada.map((p) =>
                                (p.itens || []).map((it, i) => (
                                  <li
                                    key={`${p.id}-${i}`}
                                    className="py-2 flex justify-between gap-2"
                                  >
                                    <span>
                                      {it.quantidade}x {it.nome}{' '}
                                      {it.versao && (
                                        <strong className="uppercase text-xs">
                                          ({it.versao})
                                        </strong>
                                      )}
                                    </span>
                                    <span className="font-mono font-bold">
                                      {formatarMoeda(it.preco * it.quantidade)}
                                    </span>
                                  </li>
                                ))
                              )}
                            </ul>
    
                            <div className="border-t-2 border-dashed border-current/20 pt-3 flex items-center justify-between font-mono">
                              <span className="font-bold">Total da Mesa:</span>
                              <span className="text-xl font-extrabold">
                                {formatarMoeda(totalMesaSelecionada)}
                              </span>
                            </div>
    
                            <fieldset className="space-y-2">
                              <legend className="text-sm font-semibold">
                                Forma de Pagamento
                              </legend>
                              <div className="grid grid-cols-2 gap-2">
                                {FORMAS_PAGAMENTO.map((fp) => (
                                  <button
                                    key={fp}
                                    type="button"
                                    onClick={() => {
                                      setFormaPagamento(fp);
                                      setErroPagamento('');
                                    }}
                                    aria-pressed={formaPagamento === fp}
                                    className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                                      formaPagamento === fp
                                        ? tema.botaoPrimario
                                        : tema.botaoSecundario
                                    }`}
                                  >
                                    {fp === 'Dinheiro' ? (
                                      <Banknote className="w-4 h-4" aria-hidden="true" />
                                    ) : fp === 'PIX' ? (
                                      <QrCode className="w-4 h-4" aria-hidden="true" />
                                    ) : (
                                      <CreditCard className="w-4 h-4" aria-hidden="true" />
                                    )}
                                    <span>{fp}</span>
                                  </button>
                                ))}
                              </div>
                            </fieldset>
    
                            {formaPagamento === 'Dinheiro' && (
                              <div className="space-y-2 p-3 rounded-lg border border-current/15">
                                <label
                                  htmlFor="campo-valor-recebido"
                                  className="block text-sm font-semibold"
                                >
                                  Valor Recebido (R$)
                                </label>
                                <input
                                  id="campo-valor-recebido"
                                  type="number"
                                  step="0.01"
                                  min="0"
                                  placeholder="Ex.: 100.00"
                                  value={valorRecebido}
                                  onChange={(e) => {
                                    setValorRecebido(e.target.value);
                                    setErroPagamento('');
                                  }}
                                  className={`w-full rounded-lg px-3 py-2 text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                                />
                                <div className="flex items-center justify-between text-sm font-mono pt-1">
                                  <span>Troco:</span>
                                  <span
                                    className={`font-bold text-base ${
                                      trocoCalculado < 0
                                        ? 'text-red-700'
                                        : 'text-emerald-700'
                                    }`}
                                  >
                                    {trocoCalculado < 0
                                      ? 'Valor insuficiente'
                                      : formatarMoeda(trocoCalculado)}
                                  </span>
                                </div>
                              </div>
                            )}
    
                            {erroPagamento && (
                              <div
                                role="alert"
                                className="p-3 rounded-lg bg-red-100 border border-red-400 text-red-950 text-sm"
                              >
                                {erroPagamento}
                              </div>
                            )}
    
                            <button
                              type="button"
                              onClick={solicitarConfirmacaoFechamentoMesa}
                              className={`w-full py-3 px-4 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                            >
                              Finalizar Pagamento e Liberar Mesa
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
  );
}
