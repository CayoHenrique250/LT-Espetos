import React from 'react';

export default function ConfirmSendDialog(props) {
  const { Check, carrinho, confirmarEnvioPedidoCozinha, enviandoPedido, formatarMoeda, nomeCliente, numeroMesaCliente, setModalConfirmarEnvio, tema, totalCarrinho } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-conf-envio"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            >
              <div className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${tema.bgCard}`}>
                <h3 id="titulo-conf-envio" className="text-xl font-bold">
                  Confirmar Envio do Pedido?
                </h3>
                <p className="text-sm">
                  <strong>Mesa {numeroMesaCliente}</strong> &bull; Cliente:{' '}
                  <strong>{nomeCliente}</strong>
                </p>
                <ul className="text-sm space-y-1 border-y border-current/15 py-3 max-h-48 overflow-y-auto">
                  {carrinho.map((it) => (
                    <li key={it.chaveItem} className="flex justify-between">
                      <span>
                        {it.quantidade}x {it.nome}
                        {it.versao ? ` (${it.versao})` : ''}
                      </span>
                      <span className="font-mono font-bold">
                        {formatarMoeda(it.preco * it.quantidade)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between font-mono font-extrabold text-lg">
                  <span>Total:</span>
                  <span>{formatarMoeda(totalCarrinho)}</span>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmarEnvio(false)}
                    className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                  >
                    Revisar
                  </button>
                  <button
                    type="button"
                    disabled={enviandoPedido}
                    onClick={confirmarEnvioPedidoCozinha}
                    className={`px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 ${tema.botaoPrimario}`}
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{enviandoPedido ? 'Enviando...' : 'Confirmar e Enviar'}</span>
                  </button>
                </div>
              </div>
            </div>
  );
}
