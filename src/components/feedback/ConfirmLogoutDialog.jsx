import React from 'react';

export default function ConfirmLogoutDialog(props) {
  const { confirmarLogout, setModalConfirmarLogout, tema } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-conf-logout"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            >
              <div className={`w-full max-w-sm rounded-2xl p-6 space-y-4 ${tema.bgCard}`}>
                <h3 id="titulo-conf-logout" className="text-lg font-bold">
                  Sair do Painel da Loja?
                </h3>
                <p className="text-sm">
                  Será necessário informar usuário e senha novamente para acessar a
                  área administrativa.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmarLogout(false)}
                    className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={confirmarLogout}
                    className={`px-4 py-2 rounded-lg text-sm font-bold ${tema.botaoPrimario}`}
                  >
                    Sim, sair
                  </button>
                </div>
              </div>
            </div>
  );
}
