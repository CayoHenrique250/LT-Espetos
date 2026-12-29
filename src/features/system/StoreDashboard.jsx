import React from 'react';
import KitchenPanel from '../kitchen/KitchenPanel';
import WaiterPanel from '../waiter/WaiterPanel';
import MenuManagement from '../menu/MenuManagement';
import AdminPanel from '../admin/AdminPanel';

export default function StoreDashboard(props) {
  const { Banknote, BarChart3, ChefHat, ClipboardList, Clock, CreditCard, Edit3, FORMAS_PAGAMENTO, ImageIcon, LogOut, Plus, QrCode, Receipt, TOTAL_MESAS, Trash2, TrendingUp, Users, abaLoja, abrirModalEditarProduto, abrirModalNovoProduto, agora, altoContraste, anunciar, avancarStatusPedido, calcularTempoDecorrido, dadosSemana, erroPagamento, formaPagamento, formatarHora, formatarMoeda, mesaSelecionadaGarcom, mesas, pedidos, pedidosDaMesaSelecionada, produtos, setAbaLoja, setErroPagamento, setFormaPagamento, setMesaSelecionadaGarcom, setModalConfirmarExclusao, setModalConfirmarLogout, setValorRecebido, solicitarConfirmacaoFechamentoMesa, tema, totalMesaSelecionada, trocoCalculado, valorRecebido } = props;
  return (
    <section aria-labelledby="titulo-painel-loja" className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2
                      id="titulo-painel-loja"
                      className="text-3xl font-extrabold"
                      style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    >
                      Painel da Loja
                    </h2>
                    <p className={`text-sm ${tema.textoSuave}`}>
                      Gestão em tempo real da churrasqueira, mesas, cardápio e
                      faturamento.
                    </p>
                  </div>
    
                  <button
                    type="button"
                    onClick={() => setModalConfirmarLogout(true)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${tema.botaoSecundario}`}
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Sair do Painel</span>
                  </button>
                </div>
    
                {/* ABAS DA LOJA */}
                <div
                  role="tablist"
                  aria-label="Seções do painel da loja"
                  className="flex flex-wrap gap-2 border-b border-current/15 pb-3"
                >
                  {[
                    { id: 'cozinha', label: `Cozinha (${pedidos.length})`, icone: ChefHat },
                    { id: 'garcom', label: 'Garçom / Baixa de Pedidos', icone: Receipt },
                    { id: 'cardapio', label: 'Gestão de Cardápio', icone: ClipboardList },
                    { id: 'admin', label: 'Administração', icone: BarChart3 },
                  ].map((aba) => {
                    const Icone = aba.icone;
                    const ativo = abaLoja === aba.id;
                    return (
                      <button
                        key={aba.id}
                        type="button"
                        role="tab"
                        aria-selected={ativo}
                        onClick={() => {
                          setAbaLoja(aba.id);
                          anunciar(`Aba ${aba.label} aberta.`);
                        }}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${
                          ativo ? tema.botaoPrimario : tema.botaoSecundario
                        }`}
                      >
                        <Icone className="w-4 h-4" aria-hidden="true" />
                        <span>{aba.label}</span>
                      </button>
                    );
                  })}
                </div>
    
                {/* ABA 1: COZINHA (FIFO) */}
                {abaLoja === 'cozinha' && (
                  <KitchenPanel {...props} />
                )}
    
                {/* ABA 2: GARÇOM / BAIXA DE PEDIDOS */}
                {abaLoja === 'garcom' && (
                  <WaiterPanel {...props} />
                )}
    
                {/* ABA 3: GESTÃO DE CARDÁPIO */}
                {abaLoja === 'cardapio' && (
                  <MenuManagement {...props} />
                )}
    
                {/* ABA 4: ADMINISTRAÇÃO */}
                {abaLoja === 'admin' && (
                  <AdminPanel {...props} />
                )}
              </section>
  );
}
