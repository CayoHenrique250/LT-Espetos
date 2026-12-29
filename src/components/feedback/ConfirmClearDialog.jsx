import React from 'react';

export default function ConfirmClearDialog(props) {
  const { mostrarToast, setCarrinho, setModalConfirmarLimparComanda, tema } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-conf-limpar"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            >
              <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${tema.bgCard}`}>
                <h3 id="titulo-conf-limpar" className="text-lg font-bold">
                  Remover os itens ainda não enviados?
                </h3>
                <p className="text-sm">
                  Somente os itens que ainda não foram enviados à cozinha serão removidos. Os pedidos já enviados continuarão registrados na mesa.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmarLimparComanda(false)}
                    className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCarrinho([]);
                      setModalConfirmarLimparComanda(false);
                      mostrarToast('Itens não enviados removidos. Os pedidos anteriores foram mantidos.');
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-bold bg-[#9A1C1C] text-white"
                  >
                    Sim, limpar
                  </button>
                </div>
              </div>
            </div>
  );
}
