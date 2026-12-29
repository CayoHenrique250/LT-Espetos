import React from 'react';

export default function ConfirmDeleteProductDialog(props) {
  const { confirmarRemocaoProduto, modalConfirmarExclusao, setModalConfirmarExclusao, tema } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-conf-exclusao"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            >
              <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${tema.bgCard}`}>
                <h3 id="titulo-conf-exclusao" className="text-lg font-bold">
                  Remover Produto?
                </h3>
                <p className="text-sm">
                  Deseja realmente remover{' '}
                  <strong>{modalConfirmarExclusao.nome}</strong> do cardápio?
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmarExclusao(null)}
                    className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={confirmarRemocaoProduto}
                    className="px-4 py-2 rounded-lg text-sm font-bold bg-[#9A1C1C] text-white"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </div>
  );
}
