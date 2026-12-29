import React from 'react';

export default function ConfirmCloseTableDialog(props) {
  const { confirmarFechamentoMesa, finalizandoMesa, formaPagamento, formatarMoeda, mesaSelecionadaGarcom, setModalConfirmarFechamentoMesa, tema, totalMesaSelecionada, trocoCalculado, valorRecebidoNum } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-conf-fechamento"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            >
              <div className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${tema.bgCard}`}>
                <h3 id="titulo-conf-fechamento" className="text-lg font-bold">
                  Confirmar Baixa da Mesa {mesaSelecionadaGarcom}?
                </h3>
                <div className="text-sm space-y-1 border-y border-current/15 py-3">
                  <p>
                    <strong>Forma de Pagamento:</strong> {formaPagamento}
                  </p>
                  <p>
                    <strong>Total da Conta:</strong>{' '}
                    <span className="font-mono font-bold">
                      {formatarMoeda(totalMesaSelecionada)}
                    </span>
                  </p>
                  {formaPagamento === 'Dinheiro' && (
                    <>
                      <p>
                        <strong>Valor Recebido:</strong>{' '}
                        <span className="font-mono">
                          {formatarMoeda(valorRecebidoNum)}
                        </span>
                      </p>
                      <p>
                        <strong>Troco a Devolver:</strong>{' '}
                        <span className="font-mono font-bold text-emerald-700">
                          {formatarMoeda(trocoCalculado)}
                        </span>
                      </p>
                    </>
                  )}
                </div>
                <p className={`text-xs ${tema.textoSuave}`}>
                  Ao confirmar, a venda será registrada no faturamento semanal e a
                  mesa será liberada para novos clientes.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmarFechamentoMesa(false)}
                    className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={finalizandoMesa}
                    onClick={confirmarFechamentoMesa}
                    className={`px-4 py-2 rounded-lg text-sm font-bold ${tema.botaoPrimario}`}
                  >
                    {finalizandoMesa ? 'Finalizando...' : 'Confirmar e Liberar Mesa'}
                  </button>
                </div>
              </div>
            </div>
  );
}
