import React from 'react';
import { ShoppingCart, ArrowUp } from 'lucide-react';
import { agruparItensPorCategoria, agruparListaPorCategoria } from '../../utils/orderItems';

const ORDEM_CATEGORIAS_CARDAPIO = ['Produtos', 'Bebidas', 'Acompanhamentos'];

function SkewerIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21 21 3" />
      <path d="m7.2 16.8 2.1-2.1-3.2-3.2-2.1 2.1a2.3 2.3 0 0 0 3.2 3.2Z" />
      <path d="m13 11 2.1-2.1-3.2-3.2-2.1 2.1A2.3 2.3 0 0 0 13 11Z" />
      <path d="m18.8 5.2 1.4-1.4a2.3 2.3 0 0 0-3.2-3.2l-1.4 1.4 3.2 3.2Z" />
    </svg>
  );
}

export default function CustomerArea(props) {
  const { AlertTriangle, CheckCircle2, ChefHat, Coffee, FILTROS_CARDAPIO, LogoLtEspetos, Minus, Plus, Receipt, Search, ShoppingBag, Soup, TEXTO_COMPLETO, TEXTO_SIMPLES, TOTAL_MESAS, Utensils, X, adicionarAoCarrinho, alterarQuantidadeCarrinho, altoContraste, modoNoturno, anunciar, buscaCardapio, carrinho, contagemComanda, erroPedido, formatarMoeda, grupoSelecionado, mesas, nomeCliente, numeroMesaCliente, obterVersaoProduto, pedidoConfirmadoInfo, pedidosDaComanda = [], totalComanda, produtosFiltrados, setBuscaCardapio, setErroPedido, setGrupoSelecionado, setModalConfirmarLimparComanda, setNomeCliente, setNumeroMesaCliente, setPedidoConfirmadoInfo, setVersoesSelecionadas, solicitarConfirmacaoEnvio, tema, totalCarrinho, totalItensCarrinho } = props;
  const itensAgrupadosPorCategoria = agruparItensPorCategoria(pedidosDaComanda);
  const carrinhoAgrupadoPorCategoria = agruparListaPorCategoria(carrinho);
  const produtosParaExibir = grupoSelecionado === 'Todos'
    ? [...produtosFiltrados].sort((a, b) => {
        const indiceA = ORDEM_CATEGORIAS_CARDAPIO.indexOf(a.grupo || 'Produtos');
        const indiceB = ORDEM_CATEGORIAS_CARDAPIO.indexOf(b.grupo || 'Produtos');
        return (indiceA === -1 ? ORDEM_CATEGORIAS_CARDAPIO.length : indiceA) -
          (indiceB === -1 ? ORDEM_CATEGORIAS_CARDAPIO.length : indiceB) ||
          String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR');
      })
    : produtosFiltrados;
  return (
    <div className="min-h-screen">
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
                          : modoNoturno
                          ? 'bg-[#183328] border-emerald-600 text-emerald-50'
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
                        Escolha seus itens
                      </h2>
                      <p className={`text-sm mt-1 ${tema.textoSuave}`}>
                        Espetos preparados na brasa. Escolha seus favoritos e envie o pedido à cozinha.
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
                    role="group"
                    aria-label="Filtrar produtos por categoria"
                    className="flex flex-wrap gap-2"
                  >
                    {FILTROS_CARDAPIO.map((grupo) => {
                      const ativo = grupoSelecionado === grupo;
                      const Icone =
                        grupo === 'Produtos'
                          ? SkewerIcon
                          : grupo === 'Todos'
                          ? Utensils
                          : grupo === 'Bebidas'
                          ? Coffee
                          : Soup;
                      return (
                        <button
                          key={grupo}
                          type="button"
                          aria-pressed={ativo}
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
                    role="region"
                    aria-label={`Itens de ${grupoSelecionado}`}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    {produtosFiltrados.length === 0 ? (
                      <p className={`col-span-full py-10 text-center ${tema.textoSuave}`}>
                        Nenhum item encontrado nesta categoria.
                      </p>
                    ) : (
                      produtosParaExibir.map((produto, indiceProduto) => {
                        const TituloProduto = grupoSelecionado === 'Todos' ? 'h4' : 'h3';
                        const ehComposto = produto.tipoProduto === 'composto';
                        const versaoAtual = obterVersaoProduto(produto);
                        const quantidadeNoCarrinho = carrinho
                          .filter((item) => item.id === produto.id)
                          .reduce((total, item) => total + item.quantidade, 0);
                        const quantidadeEmPedidosEnviados = itensAgrupadosPorCategoria.reduce(
                          (total, categoria) => total + categoria.itens
                            .filter((item) => item.id === produto.id)
                            .reduce((subtotal, item) => subtotal + Number(item.quantidade || 0), 0),
                          0
                        );
                        const quantidadeNaComanda = quantidadeNoCarrinho + quantidadeEmPedidosEnviados;
                        const jaAdicionado = quantidadeNaComanda > 0;
                        const precoExibido =
                          versaoAtual === 'completo'
                            ? Number(produto.precoCompleto ?? produto.preco)
                            : versaoAtual === 'simples'
                            ? Number(produto.precoSimples ?? produto.preco)
                            : Number(produto.preco);
    
                        const categoriaAnterior = produtosParaExibir[indiceProduto - 1]?.grupo || 'Produtos';
                        const categoriaAtual = produto.grupo || 'Produtos';
                        const inicioDaCategoria = grupoSelecionado === 'Todos' &&
                          (indiceProduto === 0 || categoriaAnterior !== categoriaAtual);
                        const idCategoria = `categoria-cardapio-${categoriaAtual.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

                        return (
                          <React.Fragment key={`${categoriaAtual}-${produto.id}`}>
                          {inicioDaCategoria && (
                            <section className="col-span-full pt-3 first:pt-0" aria-labelledby={idCategoria}>
                              <h3 id={idCategoria} className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                                {categoriaAtual}
                              </h3>
                              <div className="mt-2 border-b-2 border-current/20" aria-hidden="true" />
                            </section>
                          )}
                          <article
                            className={`rounded-2xl overflow-hidden flex flex-col justify-between transition ${tema.bgCard} ${jaAdicionado ? 'ring-2 ring-[#C26D1F] border-[#C26D1F] shadow-lg' : ''}`}
                          >
                            <div>
                              {/* FOTO OU PLACEHOLDER AUTORAL */}
                              <div className="h-44 w-full bg-[#241E1B] relative overflow-hidden flex items-center justify-center">
                                {produto.imagem ? (
                                  <img
                                    src={produto.imagem}
                                    alt={`Imagem ilustrativa de ${produto.nome}`}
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
    
                              </div>
    
                              <div className="p-4 space-y-3">
                                {jaAdicionado && (
                                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#8A4B13]">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F6E4C8] text-[#3B260F] px-2.5 py-1">✓ Na sua comanda</span>
                                    <span>{quantidadeNaComanda} {quantidadeNaComanda === 1 ? 'unidade' : 'unidades'}</span>
                                  </div>
                                )}
                                <div className="flex items-start justify-between gap-2">
                                  <TituloProduto
                                    className="font-bold text-lg leading-snug"
                                    style={{
                                      fontFamily: "'Fraunces', Georgia, serif",
                                    }}
                                  >
                                    {produto.nome}
                                  </TituloProduto>
                                  <span
                                    className={`font-mono font-bold text-base whitespace-nowrap ${
                                      altoContraste
                                        ? 'text-yellow-300'
                                        : modoNoturno
                                        ? 'text-[#F0B36D]'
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
                                          : modoNoturno
                                          ? 'bg-[#382F29] border-[#665545] text-[#F5EEE5]'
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
                                  {jaAdicionado ? `Adicionar mais · ${quantidadeNaComanda} na comanda` : 'Adicionar à Comanda'}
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
                          </React.Fragment>
                        );
                      })
                    )}
                  </div>
                </section>
    
                {/* COMANDA ESTILO NOTA FISCAL */}
                <aside
                  aria-labelledby="titulo-comanda"
                  id="comanda-mesa"
                  className="lg:col-span-4 scroll-mt-6"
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
                        LT ESPETOS &bull; ITENS: {contagemComanda}
                      </p>
                    </div>
    
                    {pedidosDaComanda.length > 0 && (
                      <section className="space-y-4" aria-label="Itens acumulados dos pedidos enviados à cozinha">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-bold text-sm">Itens enviados à cozinha</h3>
                          <span className="text-xs opacity-70">{pedidosDaComanda.length} {pedidosDaComanda.length === 1 ? 'envio' : 'envios'}</span>
                        </div>
                        {itensAgrupadosPorCategoria.map((categoria) => (
                          <div key={categoria.grupo} className="space-y-2">
                            <h4 className="text-xs font-extrabold uppercase tracking-wider border-b border-current/20 pb-1">
                              {categoria.grupo === 'Produtos' ? 'Produto' : categoria.grupo}
                            </h4>
                            {categoria.itens.map((item) => (
                              <div key={item.chave} className="flex justify-between gap-3 text-xs">
                                <span className="min-w-0">
                                  <strong className="font-mono">{item.quantidade}x</strong> {item.nome}
                                  {item.versao ? ` (${item.versao})` : ''}
                                  {item.resumoAcompanhamentos && (
                                    <span className="block opacity-70">{item.resumoAcompanhamentos}</span>
                                  )}
                                </span>
                                <strong className="whitespace-nowrap">{formatarMoeda(item.total)}</strong>
                              </div>
                            ))}
                          </div>
                        ))}
                        <details className="rounded-lg border border-current/15 px-3 py-2">
                          <summary className="cursor-pointer text-xs font-semibold">Ver status dos envios</summary>
                          <div className="pt-2 space-y-2">
                            {pedidosDaComanda.map((pedido) => (
                              <div key={pedido.id} className="flex flex-wrap justify-between gap-2 text-xs">
                                <span>#{pedido.protocolo || pedido.id.slice(0, 7)}</span>
                                <strong>{pedido.status || 'Pendente'}</strong>
                              </div>
                            ))}
                          </div>
                        </details>
                      </section>
                    )}

                    {carrinho.length === 0 ? (
                      <div className="py-5 text-center space-y-2">
                        <ShoppingBag className="w-8 h-8 mx-auto opacity-40" aria-hidden="true" />
                        <p className={`text-sm ${tema.textoSuave}`}>
                          {pedidosDaComanda.length > 0
                            ? 'Seus pedidos enviados continuam registrados nesta comanda. Você pode adicionar mais itens.'
                            : 'Sua comanda está vazia. Escolha seus itens no cardápio.'}
                        </p>
                      </div>
                    ) : (
                      <>
                        <h3 className="font-bold text-sm">Itens ainda não enviados</h3>
                        <div
                          aria-label="Itens ainda não enviados"
                          className="divide-y divide-dashed divide-current/20 max-h-72 overflow-y-auto pr-1"
                        >
                          {carrinhoAgrupadoPorCategoria.map((categoria) => (
                            <section key={categoria.grupo} className="py-2">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider pb-2">
                                {categoria.grupo === 'Produtos' ? 'Produto' : categoria.grupo}
                              </h4>
                              <ul className="divide-y divide-dashed divide-current/10">
                                {categoria.itens.map((item) => (
                                  <li
                                    key={item.chaveItem}
                                    className="py-3 flex items-start justify-between gap-2 text-sm"
                                  >
                                    <div className="min-w-0 flex-1">
                                      <p className="font-bold">
                                        {item.nome}{' '}
                                        {item.versao && (
                                          <span className="inline-block ml-1 px-1.5 py-0.5 rounded text-[11px] uppercase bg-[#E7D9C3] text-[#181412]">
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
                                          onClick={() => alterarQuantidadeCarrinho(item.chaveItem, -1)}
                                          aria-label={`Diminuir quantidade de ${item.nome}`}
                                          className={`min-w-10 min-h-10 inline-flex items-center justify-center rounded ${tema.botaoSecundario} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F]`}
                                        >
                                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                        <span className="font-mono font-bold text-xs">{item.quantidade}x</span>
                                        <button
                                          type="button"
                                          onClick={() => alterarQuantidadeCarrinho(item.chaveItem, 1)}
                                          aria-label={`Aumentar quantidade de ${item.nome}`}
                                          className={`min-w-10 min-h-10 inline-flex items-center justify-center rounded ${tema.botaoPrimario} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F]`}
                                        >
                                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <span className="font-bold block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                                        {formatarMoeda(item.preco * item.quantidade)}
                                      </span>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => setModalConfirmarLimparComanda(true)}
                            className="text-xs underline text-red-700 hover:text-red-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
                          >
                            Limpar itens não enviados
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
                        {formatarMoeda(totalComanda)}
                      </span>
                    </div>
                    <p className={`text-xs ${tema.textoSuave}`}>Total acumulado dos pedidos enviados e dos itens atuais.</p>
    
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

              {totalItensCarrinho > 0 && (
                <button
                  type="button"
                  onClick={() => document.getElementById('comanda-mesa')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#9A1C1C] text-white px-5 py-3.5 shadow-2xl border-2 border-[#C26D1F] hover:bg-[#7F1515] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C26D1F]"
                  aria-label={`Ir para a comanda com ${totalItensCarrinho} itens não enviados`}
                >
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                  <span className="font-bold text-sm">Comanda ({totalItensCarrinho})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Voltar ao topo"
                className="fixed bottom-24 right-5 z-40 h-11 w-11 rounded-full bg-[#181412] text-white border border-[#C26D1F] shadow-xl flex items-center justify-center hover:bg-[#2B2420] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C26D1F]"
              >
                <ArrowUp className="h-5 w-5" aria-hidden="true" />
              </button>
    </div>
  );
}
