import React from 'react';
import { X, Receipt, ShoppingBag } from 'lucide-react';
import LogoLtEspetos from '../../components/brand/LogoLtEspetos';
import { agruparItensPorCategoria, agruparListaPorCategoria } from '../../utils/orderItems';

const statusClass = (status) => {
  if (status === 'Pronto') return 'bg-emerald-100 text-emerald-900';
  if (status === 'Em Preparo') return 'bg-amber-100 text-amber-900';
  return 'bg-slate-100 text-slate-800';
};

export default function CustomerBillDialog({
  pedidos = [],
  carrinho = [],
  mesa,
  cliente,
  totalComanda = 0,
  formatarMoeda,
  onClose,
  tema,
}) {
  const totalItensEnviados = pedidos.reduce(
    (total, pedido) => total + (pedido.itens || []).reduce((soma, item) => soma + Number(item.quantidade || 0), 0),
    0
  );
  const itensAgrupadosPorCategoria = agruparItensPorCategoria(pedidos);
  const carrinhoAgrupadoPorCategoria = agruparListaPorCategoria(carrinho);

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/75 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-comanda-completa"
    >
      <section className={`w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col ${tema.bgCard}`}>
        <header className="flex items-center justify-between gap-4 p-5 border-b border-current/15">
          <div className="flex items-center gap-3 min-w-0">
            <LogoLtEspetos className="h-12 w-20 sm:w-24 shrink-0" />
            <div className="min-w-0">
              <h2 id="titulo-comanda-completa" className="text-xl font-extrabold">Comanda da Mesa {mesa || '—'}</h2>
              <p className="text-sm opacity-75">{cliente || 'Cliente não identificado'} · {totalItensEnviados + carrinho.reduce((s, i) => s + i.quantidade, 0)} itens</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar comanda" className="p-2 rounded-lg hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F]">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="p-5 overflow-y-auto space-y-5">
          {pedidos.length === 0 && carrinho.length === 0 && (
            <div className="py-10 text-center opacity-70">
              <ShoppingBag className="h-10 w-10 mx-auto mb-3" aria-hidden="true" />
              <p>Sua comanda ainda não possui pedidos.</p>
            </div>
          )}

          {itensAgrupadosPorCategoria.map((categoria) => (
            <section key={categoria.grupo} className="rounded-xl border border-current/15 p-4 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider border-b border-current/15 pb-2">
                {categoria.grupo === 'Produtos' ? 'Produto' : categoria.grupo}
              </h3>
              <ul className="space-y-3 text-sm">
                {categoria.itens.map((item) => (
                  <li key={item.chave} className="flex justify-between gap-3">
                    <span className="min-w-0">
                      <strong className="font-mono">{item.quantidade}x</strong> {item.nome}
                      {item.versao ? ` (${item.versao})` : ''}
                      {item.resumoAcompanhamentos && <span className="block text-xs opacity-70">{item.resumoAcompanhamentos}</span>}
                    </span>
                    <strong className="whitespace-nowrap">{formatarMoeda(item.total)}</strong>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {pedidos.length > 0 && (
            <section className="space-y-2">
              <h3 className="font-bold text-sm">Acompanhamento dos envios</h3>
              {pedidos.map((pedido) => (
                <div key={pedido.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-current/10 px-3 py-2 text-xs">
                  <div>
                    <strong>Pedido {pedido.protocolo || pedido.id.slice(0, 7)}</strong>
                    <p className="opacity-70">{pedido.criadoEm ? new Date(pedido.criadoEm).toLocaleString('pt-BR') : 'Horário não informado'}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 font-bold ${statusClass(pedido.status)}`}>{pedido.status || 'Pendente'}</span>
                </div>
              ))}
            </section>
          )}

          {carrinho.length > 0 && (
            <article className="rounded-xl border-2 border-dashed border-[#C26D1F] p-4 space-y-3">
              <div className="flex items-center gap-2 font-bold"><ShoppingBag className="h-5 w-5" aria-hidden="true" /> Itens ainda não enviados</div>
              {carrinhoAgrupadoPorCategoria.map((categoria) => (
                <section key={categoria.grupo} className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider border-b border-current/15 pb-1">
                    {categoria.grupo === 'Produtos' ? 'Produto' : categoria.grupo}
                  </h3>
                  {categoria.itens.map((item) => (
                    <div key={item.chaveItem} className="flex justify-between gap-3 text-sm">
                      <span>{item.quantidade}x {item.nome}{item.versao ? ` (${item.versao})` : ''}</span>
                      <strong>{formatarMoeda(item.preco * item.quantidade)}</strong>
                    </div>
                  ))}
                </section>
              ))}
            </article>
          )}
        </div>

        <footer className="p-5 border-t border-current/15">
          <div className="flex items-center justify-between gap-3 text-lg">
            <span className="font-bold">Total acumulado</span>
            <strong className="font-mono text-xl">{formatarMoeda(totalComanda)}</strong>
          </div>
          <p className="text-xs opacity-70 mt-1">Inclui os pedidos já enviados à cozinha e os itens que ainda estão no carrinho.</p>
        </footer>
      </section>
    </div>
  );
}
