import React from 'react';

export default function ProductModal(props) {
  const { GRUPOS_CARDAPIO, ImageIcon, TEXTO_COMPLETO, TEXTO_SIMPLES, Trash2, Upload, X, erroFormProduto, formProduto, handleUploadImagem, inputFileRef, inputNomeProdutoRef, processandoImagem, produtoEditando, salvarProduto, setFormProduto, setModalProdutoAberto, tema } = props;
  return (
    <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-modal-produto"
              className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
            >
              <div className={`w-full max-w-xl rounded-2xl p-6 space-y-4 my-auto ${tema.bgCard}`}>
                <div className="flex items-center justify-between">
                  <h3 id="titulo-modal-produto" className="text-xl font-bold">
                    {produtoEditando ? 'Editar Produto' : 'Cadastrar Novo Produto'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setModalProdutoAberto(false)}
                    aria-label="Fechar janela"
                    className="p-2 rounded-lg hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
    
                <form onSubmit={salvarProduto} className="space-y-4">
                  <div>
                    <label htmlFor="prod-nome" className="block text-sm font-semibold mb-1">
                      Nome do Produto *
                    </label>
                    <input
                      ref={inputNomeProdutoRef}
                      id="prod-nome"
                      type="text"
                      required
                      value={formProduto.nome}
                      onChange={(e) =>
                        setFormProduto({ ...formProduto, nome: e.target.value })
                      }
                      className={`w-full rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                    />
                  </div>
    
                  <div>
                    <label htmlFor="prod-desc" className="block text-sm font-semibold mb-1">
                      Descrição
                    </label>
                    <textarea
                      id="prod-desc"
                      rows={2}
                      value={formProduto.descricao}
                      onChange={(e) =>
                        setFormProduto({ ...formProduto, descricao: e.target.value })
                      }
                      className={`w-full rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                    />
                  </div>
    
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prod-grupo" className="block text-sm font-semibold mb-1">
                        Grupo do Cardápio *
                      </label>
                      <select
                        id="prod-grupo"
                        value={formProduto.grupo}
                        onChange={(e) =>
                          setFormProduto({ ...formProduto, grupo: e.target.value })
                        }
                        className={`w-full rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                      >
                        {GRUPOS_CARDAPIO.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
    
                    <div>
                      <label htmlFor="prod-tipo" className="block text-sm font-semibold mb-1">
                        Tipo de Produto *
                      </label>
                      <select
                        id="prod-tipo"
                        value={formProduto.tipoProduto}
                        onChange={(e) =>
                          setFormProduto({
                            ...formProduto,
                            tipoProduto: e.target.value,
                          })
                        }
                        className={`w-full rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.input}`}
                      >
                        <option value="composto">
                          Composto (Oferece Simples e Completo)
                        </option>
                        <option value="unico">Produto Único (Apenas o item)</option>
                      </select>
                    </div>
                  </div>
    
                  {/* PREÇOS CONFORME TIPO */}
                  {formProduto.tipoProduto === 'composto' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 rounded-xl border border-current/15">
                      <div>
                        <label
                          htmlFor="prod-preco-simples"
                          className="block text-sm font-semibold mb-1"
                        >
                          Valor Simples (R$) *
                        </label>
                        <input
                          id="prod-preco-simples"
                          type="number"
                          step="0.01"
                          min="0.01"
                          required
                          value={formProduto.precoSimples}
                          onChange={(e) =>
                            setFormProduto({
                              ...formProduto,
                              precoSimples: e.target.value,
                            })
                          }
                          className={`w-full rounded-lg px-3 py-2 text-sm font-mono ${tema.input}`}
                        />
                        <p className={`text-xs mt-1 ${tema.textoSuave}`}>
                          {TEXTO_SIMPLES}
                        </p>
                      </div>
    
                      <div>
                        <label
                          htmlFor="prod-preco-completo"
                          className="block text-sm font-semibold mb-1"
                        >
                          Valor Completo (R$) *
                        </label>
                        <input
                          id="prod-preco-completo"
                          type="number"
                          step="0.01"
                          min="0.01"
                          required
                          value={formProduto.precoCompleto}
                          onChange={(e) =>
                            setFormProduto({
                              ...formProduto,
                              precoCompleto: e.target.value,
                            })
                          }
                          className={`w-full rounded-lg px-3 py-2 text-sm font-mono ${tema.input}`}
                        />
                        <p className={`text-xs mt-1 ${tema.textoSuave}`}>
                          {TEXTO_COMPLETO}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="prod-preco-unico"
                        className="block text-sm font-semibold mb-1"
                      >
                        Valor Único (R$) *
                      </label>
                      <input
                        id="prod-preco-unico"
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        value={formProduto.preco}
                        onChange={(e) =>
                          setFormProduto({ ...formProduto, preco: e.target.value })
                        }
                        className={`w-full rounded-lg px-3 py-2 text-sm font-mono ${tema.input}`}
                      />
                    </div>
                  )}
    
                  {/* Upload da imagem do produto */}
                  <div className="space-y-2">
                    <label
                      htmlFor="prod-upload-img"
                      className="block text-sm font-semibold"
                    >
                      Foto do Produto
                    </label>
    
                    <input
                      ref={inputFileRef}
                      id="prod-upload-img"
                      type="file"
                      accept="image/png, image/jpeg, image/webp"
                      onChange={handleUploadImagem}
                      className="sr-only"
                    />
    
                    <div className="flex flex-wrap items-center gap-3">
                      {formProduto.imagem ? (
                        <img
                          src={formProduto.imagem}
                          alt="Pré-visualização da foto do produto"
                          className="w-20 h-20 rounded-xl object-cover border border-current/20"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-xl bg-[#241E1B] flex items-center justify-center text-[#E5B887]">
                          <ImageIcon className="w-6 h-6" aria-hidden="true" />
                        </div>
                      )}
    
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={processandoImagem}
                          onClick={() => inputFileRef.current?.click()}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D1F] ${tema.botaoSecundario}`}
                        >
                          <Upload className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {processandoImagem
                              ? 'Processando...'
                              : formProduto.imagem
                              ? 'Trocar imagem'
                              : 'Selecionar imagem'}
                          </span>
                        </button>
    
                        {formProduto.imagem && (
                          <button
                            type="button"
                            onClick={() =>
                              setFormProduto((prev) => ({ ...prev, imagem: '' }))
                            }
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-red-100 text-red-900 hover:bg-red-200"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remover foto</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
    
                  {erroFormProduto && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-100 border border-red-400 text-red-950 text-sm"
                    >
                      {erroFormProduto}
                    </div>
                  )}
    
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalProdutoAberto(false)}
                      className={`px-4 py-2 rounded-lg text-sm ${tema.botaoSecundario}`}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className={`px-4 py-2 rounded-lg text-sm font-bold ${tema.botaoPrimario}`}
                    >
                      Salvar Produto
                    </button>
                  </div>
                </form>
              </div>
            </div>
  );
}
