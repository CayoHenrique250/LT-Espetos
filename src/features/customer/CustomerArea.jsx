import React from 'react';

export default function CustomerArea(props) {
  const { AlertTriangle, CheckCircle2, ChefHat, Coffee, GRUPOS_CARDAPIO, LogoLtEspetos, Minus, Plus, Receipt, Search, ShoppingBag, Soup, TEXTO_COMPLETO, TEXTO_SIMPLES, TOTAL_MESAS, Utensils, X, adicionarAoCarrinho, alterarQuantidadeCarrinho, altoContraste, anunciar, buscaCardapio, carrinho, erroPedido, formatarMoeda, grupoSelecionado, mesas, nomeCliente, numeroMesaCliente, obterVersaoProduto, pedidoConfirmadoInfo, produtosFiltrados, setBuscaCardapio, setErroPedido, setGrupoSelecionado, setModalConfirmarLimparComanda, setNomeCliente, setNumeroMesaCliente, setPedidoConfirmadoInfo, setVersoesSelecionadas, solicitarConfirmacaoEnvio, tema, totalCarrinho, totalItensCarrinho } = props;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <section
                  aria-labelledby="titulo-cardapio"
                  className="lg:col-span-8 space-y-6"
                >
                  {/* TELA DE PEDIDO CONFIRMADO */}
                  {pedidoConfirmadoInfo && (
                    <div
                      role="status"
                      className={`rounded-2xl p-6 space-y-4 border-2 ${
                        altoContraste
                          ? 'bg-black border-yellow-400 text-white'
                          : 'bg-emerald-50 border-emerald-700 text-emerald-950'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className="w-8 h-8 text-emerald-700 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <h2
                              className="text-xl font-extrabold"
                              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                            >
                              Pedido Confirmado na Cozinha!
                            </h2>
                            <p className="text-sm">
                              Protocolo{' '}
                              <strong className="font-mono">
                                {pedidoConfirmadoInfo.protocolo}
                              </strong>{' '}
                              &bull; Mesa {pedidoConfirmadoInfo.mesa} &bull;{' '}
                              {pedidoConfirmadoInfo.horario}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPedidoConfirmadoInfo(null)}
                          aria-label="Fechar confirmação do pedido"
                          className="p-1.5 rounded-lg hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                        >
                          <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </div>
    
                      <p className="text-sm">
                        Obrigado, <strong>{pedidoConfirmadoInfo.clienteNome}</strong>!
                        Sua comanda foi enviada para a churrasqueira. Você já pode
                        continuar pedindo na mesma mesa se desejar.
                      </p>
    
                      <ul className="text-sm space-y-1 border-t border-current/20 pt-2">
                        {pedidoConfirmadoInfo.itens.map((it, idx) => (
                          <li key={idx} className="flex justify-between">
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
                    </div>
                  )}
    
                  {/* CABEÇALHO E BUSCA DO CARDÁPIO */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <h2
                        id="titulo-cardapio"
                        className="text-3xl font-extrabold tracking-tight"
                        style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                      >
                        Cardápio da Casa
                      </h2>
                      <p className={`text-sm mt-1 ${tema.textoSuave}`}>
                        Espetos assados na hora no carvão. Escolha a versão Simples
                        ou Completo nos espetos principais.
                      </p>
                    </div>
    
                    <div className="relative w-full sm:w-64">
                      <label htmlFor="busca-cardapio" className="sr-only">
                        Buscar item no cardápio
                      </label>
                      <Search
                        className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
                        aria-hidden="true"
                      />
                      <input
                        id="busca-cardapio"
                        type="search"
                        placeholder="Buscar espeto ou bebida..."
                        value={buscaCardapio}
                        onChange={(e) => setBuscaCardapio(e.target.value)}
                        className={`w-full rounded-lg pl-9 pr-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                      />
                    </div>
                  </div>
    
                  {/* ABAS DE CATEGORIAS */}
                  <div
                    role="tablist"
                    aria-label="Categorias do cardápio"
                    className="flex flex-wrap gap-2"
                  >
                    {GRUPOS_CARDAPIO.map((grupo) => {
                      const ativo = grupoSelecionado === grupo;
                      const Icone =
                        grupo === 'Produtos'
                          ? Utensils
                          : grupo === 'Bebidas'
                          ? Coffee
                          : Soup;
                      return (
                        <button
                          key={grupo}
                          type="button"
                          role="tab"
                          aria-selected={ativo}
                          onClick={() => {
                            setGrupoSelecionado(grupo);
                            anunciar(`Categoria ${grupo} selecionada.`);
                          }}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                            ativo ? tema.botaoPrimario : tema.botaoSecundario
                          }`}
                        >
                          <Icone className="w-4 h-4" aria-hidden="true" />
                          <span>{grupo}</span>
                        </button>
                      );
                    })}
                  </div>
    
                  {/* GRADE DE PRODUTOS */}
                  <div
                    role="tabpanel"
                    aria-label={`Itens de ${grupoSelecionado}`}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    {produtosFiltrados.length === 0 ? (
                      <p className={`col-span-full py-10 text-center ${tema.textoSuave}`}>
                        Nenhum item encontrado nesta categoria.
                      </p>
                    ) : (
                      produtosFiltrados.map((produto) => {
                        const ehComposto = produto.tipoProduto === 'composto';
                        const versaoAtual = obterVersaoProduto(produto);
                        const precoExibido =
                          versaoAtual === 'completo'
                            ? Number(produto.precoCompleto ?? produto.preco)
                            : versaoAtual === 'simples'
                            ? Number(produto.precoSimples ?? produto.preco)
                            : Number(produto.preco);
    
                        return (
                          <article
                            key={produto.id}
                            className={`rounded-2xl overflow-hidden flex flex-col justify-between transition ${tema.bgCard}`}
                          >
                            <div>
                              {/* FOTO OU PLACEHOLDER AUTORAL */}
                              <div className="h-44 w-full bg-[#241E1B] relative overflow-hidden flex items-center justify-center">
                                {produto.imagem ? (
                                  <img
                                    src={produto.imagem}
                                    alt={`Foto de ${produto.nome}`}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="flex flex-col items-center justify-center text-[#E5B887] gap-1">
                                    <LogoLtEspetos altoContraste={altoContraste} />
                                    <span className="text-xs font-semibold">
                                      LT Espetos
                                    </span>
                                  </div>
                                )}
    
                                {ehComposto && (
                                  <span
                                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold shadow ${
                                      altoContraste
                                        ? 'bg-yellow-400 text-black'
                                        : 'bg-[#181412]/90 text-[#F59E0B] border border-[#C26D1F]/50'
                                    }`}
                                  >
                                    Permite Completo
                                  </span>
                                )}
                              </div>
    
                              <div className="p-4 space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                  <h3
                                    className="font-bold text-lg leading-snug"
                                    style={{
                                      fontFamily: "'Fraunces', Georgia, serif",
                                    }}
                                  >
                                    {produto.nome}
                                  </h3>
                                  <span
                                    className={`font-mono font-bold text-base whitespace-nowrap ${
                                      altoContraste
                                        ? 'text-yellow-300'
                                        : 'text-[#9A1C1C]'
                                    }`}
                                  >
                                    {formatarMoeda(precoExibido)}
                                  </span>
                                </div>
    
                                <p className={`text-sm ${tema.textoSuave}`}>
                                  {produto.descricao}
                                </p>
    
                                {/* SELETOR INTERATIVO SIMPLES vs COMPLETO */}
                                {ehComposto && (
                                  <fieldset className="space-y-2 pt-1">
                                    <legend className="text-xs font-bold uppercase tracking-wider opacity-80">
                                      Escolha a versão:
                                    </legend>
                                    <div className="grid grid-cols-2 gap-2">
                                      <button
                                        type="button"
                                        role="radio"
                                        aria-checked={versaoAtual === 'simples'}
                                        onClick={() =>
                                          setVersoesSelecionadas((prev) => ({
                                            ...prev,
                                            [produto.id]: 'simples',
                                          }))
                                        }
                                        className={`px-3 py-2 rounded-lg text-xs font-bold border transition text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                                          versaoAtual === 'simples'
                                            ? altoContraste
                                              ? 'bg-yellow-400 text-black border-yellow-400'
                                              : 'bg-[#181412] text-[#FAF6EE] border-[#181412]'
                                            : tema.botaoSecundario
                                        }`}
                                      >
                                        <div>Simples</div>
                                        <div className="font-mono mt-0.5">
                                          {formatarMoeda(produto.precoSimples)}
                                        </div>
                                      </button>
    
                                      <button
                                        type="button"
                                        role="radio"
                                        aria-checked={versaoAtual === 'completo'}
                                        onClick={() =>
                                          setVersoesSelecionadas((prev) => ({
                                            ...prev,
                                            [produto.id]: 'completo',
                                          }))
                                        }
                                        className={`px-3 py-2 rounded-lg text-xs font-bold border transition text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                                          versaoAtual === 'completo'
                                            ? altoContraste
                                              ? 'bg-yellow-400 text-black border-yellow-400'
                                              : 'bg-[#9A1C1C] text-white border-[#9A1C1C]'
                                            : tema.botaoSecundario
                                        }`}
                                      >
                                        <div>Completo</div>
                                        <div className="font-mono mt-0.5">
                                          {formatarMoeda(produto.precoCompleto)}
                                        </div>
                                      </button>
                                    </div>
    
                                    <p
                                      className={`text-xs p-2 rounded-lg border ${
                                        altoContraste
                                          ? 'border-yellow-400 text-yellow-300'
                                          : 'bg-[#FAF6EE] border-[#E5DAC8] text-[#4A403A]'
                                      }`}
                                    >
                                      {versaoAtual === 'completo'
                                        ? TEXTO_COMPLETO
                                        : TEXTO_SIMPLES}
                                    </p>
                                  </fieldset>
                                )}
                              </div>
                            </div>
    
                            <div className="px-4 pb-4 pt-1">
                              <button
                                type="button"
                                onClick={() => adicionarAoCarrinho(produto)}
                                aria-label={`Adicionar ${produto.nome}${
                                  ehComposto
                                    ? ` versão ${
                                        versaoAtual === 'completo'
                                          ? 'Completo'
                                          : 'Simples'
                                      }`
                                    : ''
                                } à comanda por ${formatarMoeda(precoExibido)}`}
                                className={`w-full py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                              >
                                <Plus className="w-4 h-4" aria-hidden="true" />
                                <span>
                                  Adicionar à Comanda
                                  {ehComposto
                                    ? ` (${
                                        versaoAtual === 'completo'
                                          ? 'Completo'
                                          : 'Simples'
                                      })`
                                    : ''}
                                </span>
                              </button>
                            </div>
                          </article>
                        );
                      })
                    )}
                  </div>
                </section>
    
                {/* COMANDA ESTILO NOTA FISCAL */}
                <aside
                  aria-labelledby="titulo-comanda"
                  className="lg:col-span-4 lg:sticky lg:top-24"
                >
                  <div className={`rounded-2xl p-5 space-y-5 ${tema.comanda}`}>
                    <div className="text-center border-b-2 border-dashed border-current/25 pb-4">
                      <div className="inline-flex items-center gap-2 font-extrabold text-lg uppercase tracking-wider">
                        <Receipt className="w-5 h-5" aria-hidden="true" />
                        <h2 id="titulo-comanda">Comanda da Mesa</h2>
                      </div>
                      <p
                        className={`text-xs mt-1 ${tema.textoSuave}`}
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        LT ESPETOS &bull; ITENS: {totalItensCarrinho}
                      </p>
                    </div>
    
                    {carrinho.length === 0 ? (
                      <div className="py-6 text-center space-y-2">
                        <ShoppingBag
                          className="w-8 h-8 mx-auto opacity-40"
                          aria-hidden="true"
                        />
                        <p className={`text-sm ${tema.textoSuave}`}>
                          Sua comanda está vazia. Escolha seus itens no cardápio.
                        </p>
                      </div>
                    ) : (
                      <>
                        <ul
                          aria-label="Itens da comanda"
                          className="divide-y divide-dashed divide-current/20 max-h-72 overflow-y-auto pr-1"
                        >
                          {carrinho.map((item) => (
                            <li
                              key={item.chaveItem}
                              className="py-3 flex items-start justify-between gap-2 text-sm"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="font-bold">
                                  {item.nome}{' '}
                                  {item.versao && (
                                    <span
                                      className={`inline-block ml-1 px-1.5 py-0.5 rounded text-[11px] uppercase ${
                                        item.versao === 'Completo'
                                          ? 'bg-[#9A1C1C] text-white'
                                          : 'bg-[#181412] text-white'
                                      }`}
                                    >
                                      {item.versao}
                                    </span>
                                  )}
                                </p>
                                {item.resumoAcompanhamentos && (
                                  <p className={`text-xs mt-0.5 ${tema.textoSuave}`}>
                                    {item.resumoAcompanhamentos}
                                  </p>
                                )}
                                <div className="flex items-center gap-2 mt-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      alterarQuantidadeCarrinho(item.chaveItem, -1)
                                    }
                                    aria-label={`Diminuir quantidade de ${item.nome}`}
                                    className={`p-1 rounded ${tema.botaoSecundario}`}
                                  >
                                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                  <span className="font-mono font-bold text-xs">
                                    {item.quantidade}x
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      alterarQuantidadeCarrinho(item.chaveItem, 1)
                                    }
                                    aria-label={`Aumentar quantidade de ${item.nome}`}
                                    className={`p-1 rounded ${tema.botaoPrimario}`}
                                  >
                                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                              <div className="text-right">
                                <span
                                  className="font-bold block"
                                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                                >
                                  {formatarMoeda(item.preco * item.quantidade)}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
    
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => setModalConfirmarLimparComanda(true)}
                            className="text-xs underline text-red-700 hover:text-red-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
                          >
                            Limpar comanda
                          </button>
                        </div>
                      </>
                    )}
    
                    <div
                      className="border-t-2 border-dashed border-current/25 pt-3 flex items-center justify-between"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      <span className="font-bold text-base uppercase">Total:</span>
                      <span className="font-extrabold text-xl">
                        {formatarMoeda(totalCarrinho)}
                      </span>
                    </div>
    
                    <form onSubmit={solicitarConfirmacaoEnvio} className="space-y-4">
                      <div>
                        <label
                          htmlFor="campo-mesa"
                          className="block text-sm font-semibold mb-1"
                        >
                          Número da Mesa *
                        </label>
                        <select
                          id="campo-mesa"
                          required
                          aria-required="true"
                          value={numeroMesaCliente}
                          onChange={(e) => {
                            setNumeroMesaCliente(e.target.value);
                            setErroPedido('');
                          }}
                          className={`w-full rounded-lg px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                        >
                          <option value="">Selecione sua mesa (1 a 15)</option>
                          {Array.from({ length: TOTAL_MESAS }, (_, idx) => {
                            const num = idx + 1;
                            const m = mesas[num];
                            const ocupada = m?.status === 'ocupada';
                            return (
                              <option key={num} value={num}>
                                Mesa {num}{ocupada ? ' (Ocupada)' : ' (Livre)'}
                              </option>
                            );
                          })}
                        </select>
                      </div>
    
                      <div>
                        <label
                          htmlFor="campo-nome-cliente"
                          className="block text-sm font-semibold mb-1"
                        >
                          Seu Nome *
                        </label>
                        <input
                          id="campo-nome-cliente"
                          type="text"
                          required
                          aria-required="true"
                          placeholder="Ex.: Carlos Eduardo"
                          value={nomeCliente}
                          onChange={(e) => {
                            setNomeCliente(e.target.value);
                            setErroPedido('');
                          }}
                          className={`w-full rounded-lg px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                        />
                      </div>
    
                      {erroPedido && (
                        <div
                          role="alert"
                          className="p-3 rounded-lg bg-red-100 border border-red-400 text-red-950 text-sm flex items-start gap-2"
                        >
                          <AlertTriangle
                            className="w-5 h-5 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{erroPedido}</span>
                        </div>
                      )}
    
                      <button
                        type="submit"
                        disabled={carrinho.length === 0}
                        className={`w-full py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoPrimario}`}
                      >
                        <ChefHat className="w-5 h-5" aria-hidden="true" />
                        <span>Revisar e Enviar para a Cozinha</span>
                      </button>
                    </form>
                  </div>
                </aside>
              </div>
  );
}
