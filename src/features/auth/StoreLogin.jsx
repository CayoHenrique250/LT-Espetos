import React from 'react';

export default function StoreLogin(props) {
  const { AlertTriangle, Eye, EyeOff, ShieldCheck, bloqueadoAte, erroLogin, handleLoginLoja, loginEmail, loginSenha, mostrarSenha, segundosRestantes, setLoginEmail, setLoginSenha, setMostrarSenha, tema } = props;
  return (
    <section
                aria-labelledby="titulo-login-loja"
                className="max-w-md mx-auto py-8"
              >
                <div className={`rounded-2xl p-6 sm:p-8 space-y-6 ${tema.bgCard}`}>
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-[#181412] text-[#F59E0B] flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h2
                      id="titulo-login-loja"
                      className="text-2xl font-extrabold"
                      style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    >
                      Acesso Restrito — Loja
                    </h2>
                    <p className={`text-sm ${tema.textoSuave}`}>
                      Área exclusiva para cozinha, garçons e gerência do LT Espetos.
                    </p>
                  </div>
    
                  <form onSubmit={handleLoginLoja} className="space-y-4">
                    <div>
                      <label
                        htmlFor="login-email"
                        className="block text-sm font-semibold mb-1"
                      >
                        E-mail do Responsável *
                      </label>
                      <input
                        id="login-email"
                        type="email"
                        required
                        aria-required="true"
                        autoComplete="username"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="gerente@ltespetos.com"
                        className={`w-full rounded-lg px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                      />
                    </div>
    
                    <div>
                      <label
                        htmlFor="login-senha"
                        className="block text-sm font-semibold mb-1"
                      >
                        Senha *
                      </label>
                      <div className="relative">
                        <input
                          id="login-senha"
                          type={mostrarSenha ? 'text' : 'password'}
                          required
                          aria-required="true"
                          autoComplete="current-password"
                          value={loginSenha}
                          onChange={(e) => setLoginSenha(e.target.value)}
                          className={`w-full rounded-lg pl-3 pr-11 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                        />
                        <button
                          type="button"
                          onClick={() => setMostrarSenha((p) => !p)}
                          aria-pressed={mostrarSenha}
                          aria-label={
                            mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'
                          }
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F]"
                        >
                          {mostrarSenha ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
    
                    {erroLogin && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-100 border border-red-400 text-red-950 text-sm flex items-start gap-2"
                      >
                        <AlertTriangle
                          className="w-5 h-5 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{erroLogin}</span>
                      </div>
                    )}
    
                    <button
                      type="submit"
                      disabled={bloqueadoAte > Date.now()}
                      className={`w-full py-3 px-4 rounded-lg text-sm font-bold transition disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                    >
                      {bloqueadoAte > Date.now()
                        ? `Aguarde ${segundosRestantes}s...`
                        : 'Entrar no Painel da Loja'}
                    </button>
                  </form>
    
                </div>
              </section>
  );
}
