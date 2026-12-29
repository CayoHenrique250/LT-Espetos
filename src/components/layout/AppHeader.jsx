import React from 'react';
import { Receipt } from 'lucide-react';
import LogoLtEspetos from '../brand/LogoLtEspetos';

export default function AppHeader({
  tema,
  altoContraste,
  modoSistema,
  setComandaAberta,
  contagemComanda = 0,
}) {
  return (
    <header className={`${tema.bgHeader} relative z-20 shadow-md`}>
      <div className="max-w-7xl mx-auto min-h-[88px] px-4 py-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="justify-self-start">
          <LogoLtEspetos className="h-14 sm:h-16 w-auto max-w-[150px] sm:max-w-[190px]" />
        </div>

        <h1
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-center"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          {modoSistema === 'cliente' ? 'Cardápio' : 'Painel da Loja'}
        </h1>

        <div className="justify-self-end">
          {modoSistema === 'cliente' && (
            <button
              type="button"
              onClick={() => setComandaAberta(true)}
              aria-label={`Abrir comanda. ${contagemComanda} itens na comanda.`}
              className={`relative inline-flex items-center justify-center h-11 w-11 rounded-xl border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                altoContraste
                  ? 'border-yellow-300 bg-yellow-400 text-black'
                  : 'border-white/20 bg-white/10 text-[#FAF6EE] hover:bg-white/20'
              }`}
            >
              <Receipt className="h-5 w-5" aria-hidden="true" />
              {contagemComanda > 0 && (
                <span className="absolute -top-2 -right-2 min-w-6 h-6 px-1 rounded-full bg-[#C26D1F] text-white text-xs font-extrabold flex items-center justify-center border-2 border-[#181412]">
                  {contagemComanda > 99 ? '99+' : contagemComanda}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
