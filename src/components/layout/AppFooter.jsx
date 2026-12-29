import React from 'react';
import { Lock, Utensils } from 'lucide-react';

export default function AppFooter({
  altoContraste = false,
  modoSistema = 'cliente',
  setModoSistema,
}) {
  const noModoCliente = modoSistema === 'cliente';

  return (
    <footer
      className={`mt-12 border-t px-4 py-6 text-center text-xs sm:text-sm ${
        altoContraste
          ? 'border-yellow-400 bg-black text-yellow-300'
          : 'border-[#2B2420] bg-[#181412] text-[#E7D9C3]'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          &copy; {new Date().getFullYear()} <strong>LT Espetos</strong> &mdash;
        </p>
        <button
          type="button"
          onClick={() => setModoSistema(noModoCliente ? 'loja' : 'cliente')}
          className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2 font-semibold hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {noModoCliente ? (
            <><Lock className="h-4 w-4" aria-hidden="true" /> Acesso Restrito (Loja)</>
          ) : (
            <><Utensils className="h-4 w-4" aria-hidden="true" /> Voltar ao Cardápio</>
          )}
        </button>
      </div>
    </footer>
  );
}
