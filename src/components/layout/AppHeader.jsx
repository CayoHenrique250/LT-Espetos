import React from 'react';

export default function AppHeader(props) {
  const { Lock, LogoLtEspetos, Utensils, altoContraste, anunciar, modoSistema, setModoSistema, tema } = props;
  return (
    <header className={`${tema.bgHeader} sticky top-0 z-30 shadow-md`}>
            <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <LogoLtEspetos altoContraste={altoContraste} />
                <div>
                  <h1
                    className="text-2xl font-extrabold tracking-tight leading-none"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    LT Espetos
                  </h1>
              
                </div>
              </div>
    
              <nav
                aria-label="Navegação principal"
                className="flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <button
                  type="button"
                  onClick={() => {
                    setModoSistema('cliente');
                    anunciar('Área do Cliente selecionada.');
                  }}
                  aria-current={modoSistema === 'cliente' ? 'page' : undefined}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    modoSistema === 'cliente'
                      ? altoContraste
                        ? 'bg-yellow-400 text-black'
                        : 'bg-[#9A1C1C] text-[#FAF6EE]'
                      : 'bg-[#2B2420] text-[#E7D9C3] hover:bg-[#3A312B]'
                  }`}
                >
                  <Utensils className="w-4 h-4" aria-hidden="true" />
                  <span>Cardápio do Cliente</span>
                </button>
    
                <button
                  type="button"
                  onClick={() => {
                    setModoSistema('loja');
                    anunciar('Acesso Restrito da Loja selecionado.');
                  }}
                  aria-current={modoSistema === 'loja' ? 'page' : undefined}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    modoSistema === 'loja'
                      ? altoContraste
                        ? 'bg-yellow-400 text-black'
                        : 'bg-[#C26D1F] text-white'
                      : 'bg-[#2B2420] text-[#E7D9C3] hover:bg-[#3A312B]'
                  }`}
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Acesso Restrito (Loja)</span>
                </button>
              </nav>
            </div>
          </header>
  );
}
