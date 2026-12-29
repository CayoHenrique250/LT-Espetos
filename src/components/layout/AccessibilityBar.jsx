import React from 'react';
import { Contrast, Moon, Sun, Type } from 'lucide-react';

export default function AccessibilityBar({
  altoContraste,
  modoNoturno,
  anunciar,
  setAltoContraste,
  setEscalaFonte,
  setModoNoturno,
}) {
  return (
    <div
      role="region"
      aria-label="Opções de acessibilidade e aparência"
      className={`w-full py-2 px-4 text-xs sm:text-sm ${
        altoContraste
          ? 'bg-black border-b border-yellow-400 text-yellow-300'
          : 'bg-[#241E1B] text-[#E7D9C3] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-end gap-2">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black focus:font-semibold focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              setEscalaFonte((p) => Math.max(85, p - 10));
              anunciar('Tamanho da fonte diminuído.');
            }}
            aria-label="Diminuir tamanho da fonte"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span>A-</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setEscalaFonte(100);
              anunciar('Tamanho da fonte restaurado para o padrão.');
            }}
            aria-label="Restaurar tamanho padrão da fonte"
            className="px-2.5 py-1 rounded border border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Padrão
          </button>

          <button
            type="button"
            onClick={() => {
              setEscalaFonte((p) => Math.min(130, p + 10));
              anunciar('Tamanho da fonte aumentado.');
            }}
            aria-label="Aumentar tamanho da fonte"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Type className="w-4 h-4" aria-hidden="true" />
            <span>A+</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setModoNoturno((p) => !p);
              anunciar(!modoNoturno ? 'Modo noturno ativado.' : 'Modo noturno desativado.');
            }}
            aria-pressed={modoNoturno}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              modoNoturno ? 'bg-[#E7D9C3] text-[#181412] border-[#E7D9C3] font-bold' : 'border-white/25 hover:bg-white/10'
            }`}
          >
            {modoNoturno ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            <span>{modoNoturno ? 'Modo claro' : 'Modo noturno'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAltoContraste((p) => !p);
              anunciar(!altoContraste ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.');
            }}
            aria-pressed={altoContraste}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              altoContraste
                ? 'bg-yellow-400 text-black border-yellow-400 font-bold'
                : 'border-white/25 hover:bg-white/10'
            }`}
          >
            <Contrast className="w-4 h-4" aria-hidden="true" />
            <span>Alto Contraste</span>
          </button>
        </div>
      </div>
    </div>
  );
}
