/* Orquestração do sistema: mantém estado e regras de negócio compartilhadas.
 * As telas e elementos de interface estão separados em componentes por funcionalidade.
 */
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
} from 'firebase/firestore';
import {
  ShoppingBag,
  Utensils,
  Coffee,
  Soup,
  Plus,
  Minus,
  Trash2,
  ChefHat,
  Receipt,
  ClipboardList,
  BarChart3,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Edit3,
  X,
  Contrast,
  Type,
  CreditCard,
  Banknote,
  QrCode,
  Users,
  TrendingUp,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Upload,
  Search,
  Check,
  ShieldCheck,
  Image as ImageIcon,
} from 'lucide-react';

// Firebase centralizado: configuração carregada pelas variáveis VITE_*.
import { auth, db, appId } from '../../services/firebase';
import { TOTAL_MESAS, GRUPOS_CARDAPIO, FORMAS_PAGAMENTO, TEXTO_SIMPLES, TEXTO_COMPLETO } from '../../constants/business';
import { PRODUTOS_INICIAIS } from '../../data/initialProducts';
import { formatarMoeda, formatarHora, calcularTempoDecorrido, gerarProtocolo } from '../../utils/formatters';
import { comprimirImagemParaBase64 } from '../../utils/image';
import useCurrentTime from '../../hooks/useCurrentTime';

import LogoLtEspetos from '../../components/brand/LogoLtEspetos';
import ToastViewport from '../../components/feedback/ToastViewport';
import AccessibilityBar from '../../components/layout/AccessibilityBar';
import AppHeader from '../../components/layout/AppHeader';
import AppFooter from '../../components/layout/AppFooter';
import CustomerArea from '../customer/CustomerArea';
import StoreLogin from '../auth/StoreLogin';
import StoreDashboard from './StoreDashboard';
import ProductModal from '../menu/ProductModal';
import ConfirmSendDialog from '../../components/feedback/ConfirmSendDialog';
import ConfirmClearDialog from '../../components/feedback/ConfirmClearDialog';
import ConfirmCloseTableDialog from '../../components/feedback/ConfirmCloseTableDialog';
import ConfirmDeleteProductDialog from '../../components/feedback/ConfirmDeleteProductDialog';
import ConfirmLogoutDialog from '../../components/feedback/ConfirmLogoutDialog';

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  // --- Autenticação Firebase ---
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // --- Acessibilidade ---
  const [escalaFonte, setEscalaFonte] = useState(100);
  const [altoContraste, setAltoContraste] = useState(false);
  const [anuncioPolite, setAnuncioPolite] = useState('');
  const [anuncioAssertive, setAnuncioAssertive] = useState('');

  // --- Toasts de Confirmação ---
  const [toasts, setToasts] = useState([]);

  // --- Navegação e Acesso Restrito da Loja ---
  const [modoSistema, setModoSistema] = useState('cliente'); // 'cliente' | 'loja'
  const [lojaAutenticada, setLojaAutenticada] = useState(false);
  const [abaLoja, setAbaLoja] = useState('cozinha'); // 'cozinha' | 'garcom' | 'cardapio' | 'admin'
  const [grupoSelecionado, setGrupoSelecionado] = useState('Produtos');
  const [buscaCardapio, setBuscaCardapio] = useState('');

  // --- Login Administrativo + Proteção contra Força Bruta ---
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSenha, setLoginSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroLogin, setErroLogin] = useState('');
  const [tentativasFalhas, setTentativasFalhas] = useState(0);
  const [bloqueadoAte, setBloqueadoAte] = useState(0);
  const [segundosRestantes, setSegundosRestantes] = useState(0);

  // --- Dados em Tempo Real (Firestore) ---
  const [produtos, setProdutos] = useState([]);
  const [mesas, setMesas] = useState({});
  const [pedidos, setPedidos] = useState([]);
  const [vendas, setVendas] = useState([]);

  // --- Área do Cliente (Seleção Simples/Completo + Carrinho) ---
  const [versoesSelecionadas, setVersoesSelecionadas] = useState({}); // { [produtoId]: 'simples' | 'completo' }
  const [carrinho, setCarrinho] = useState([]);
  const [numeroMesaCliente, setNumeroMesaCliente] = useState('');
  const [nomeCliente, setNomeCliente] = useState('');
  const [erroPedido, setErroPedido] = useState('');
  const [pedidoConfirmadoInfo, setPedidoConfirmadoInfo] = useState(null);
  const [enviandoPedido, setEnviandoPedido] = useState(false);

  // --- Modais de Confirmação Obrigatórios ---
  const [modalConfirmarEnvio, setModalConfirmarEnvio] = useState(false);
  const [modalConfirmarLimparComanda, setModalConfirmarLimparComanda] = useState(false);
  const [modalConfirmarFechamentoMesa, setModalConfirmarFechamentoMesa] = useState(false);
  const [modalConfirmarExclusao, setModalConfirmarExclusao] = useState(null);
  const [modalConfirmarLogout, setModalConfirmarLogout] = useState(false);

  // --- Garçom ---
  const [mesaSelecionadaGarcom, setMesaSelecionadaGarcom] = useState(null);
  const [formaPagamento, setFormaPagamento] = useState('PIX');
  const [valorRecebido, setValorRecebido] = useState('');
  const [erroPagamento, setErroPagamento] = useState('');
  const [finalizandoMesa, setFinalizandoMesa] = useState(false);

  // --- Cadastro / Edição de Produto ---
  const [modalProdutoAberto, setModalProdutoAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);
  const [processandoImagem, setProcessandoImagem] = useState(false);
  const [erroFormProduto, setErroFormProduto] = useState('');
  const [formProduto, setFormProduto] = useState({
    nome: '',
    descricao: '',
    grupo: 'Produtos',
    tipoProduto: 'composto', // 'unico' | 'composto'
    preco: '',
    precoSimples: '',
    precoCompleto: '',
    imagem: '',
  });

  const agora = useCurrentTime(30000);
  const inputNomeProdutoRef = useRef(null);
  const inputFileRef = useRef(null);

  // --- Anúncios para Leitores de Tela + Toasts ---
  const anunciar = useCallback((mensagem, urgente = false) => {
    if (urgente) {
      setAnuncioAssertive('');
      setTimeout(() => setAnuncioAssertive(mensagem), 50);
    } else {
      setAnuncioPolite('');
      setTimeout(() => setAnuncioPolite(mensagem), 50);
    }
  }, []);

  const mostrarToast = useCallback(
    (mensagem, tipo = 'sucesso') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, mensagem, tipo }]);
      anunciar(mensagem, tipo === 'erro');
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    [anunciar]
  );

  // ============================================================================
  // EFEITO: IDIOMA PT-BR, FONTES ARTESANAIS, RELÓGIO E VLIBRAS
  // ============================================================================
  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
    document.title = 'LT Espetos';

    // Carregar Google Fonts (Fraunces, Plus Jakarta Sans e JetBrains Mono)
    if (!document.getElementById('lt-espetos-fonts')) {
      const link = document.createElement('link');
      link.id = 'lt-espetos-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    // VLibras oficial sem duplicação
    if (!document.getElementById('vlibras-script')) {
      const script = document.createElement('script');
      script.id = 'vlibras-script';
      script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
      script.async = true;
      script.onload = () => {
        try {
          if (window.VLibras && window.VLibras.Widget) {
            new window.VLibras.Widget('https://vlibras.gov.br/app');
          }
        } catch (err) {
          console.error('Erro ao iniciar VLibras:', err);
        }
      };
      document.body.appendChild(script);
    }

  }, []);

  // Contador do bloqueio de força bruta no login
  useEffect(() => {
    if (!bloqueadoAte) return;
    const timer = setInterval(() => {
      const rest = Math.ceil((bloqueadoAte - Date.now()) / 1000);
      if (rest <= 0) {
        setBloqueadoAte(0);
        setSegundosRestantes(0);
        setTentativasFalhas(0);
        setErroLogin('');
        clearInterval(timer);
      } else {
        setSegundosRestantes(rest);
      }
    }, 500);
    return () => clearInterval(timer);
  }, [bloqueadoAte]);

  // Fechamento de modais com tecla ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalProdutoAberto(false);
        setModalConfirmarEnvio(false);
        setModalConfirmarLimparComanda(false);
        setModalConfirmarFechamentoMesa(false);
        setModalConfirmarExclusao(null);
        setModalConfirmarLogout(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (modalProdutoAberto && inputNomeProdutoRef.current) {
      inputNomeProdutoRef.current.focus();
    }
  }, [modalProdutoAberto]);

  // ============================================================================
  // FIREBASE: AUTENTICAÇÃO E LISTENERS EM TEMPO REAL
  // ============================================================================
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (!currentUser) {
          await signInAnonymously(auth);
          return;
        }
        setUser(currentUser);
        if (currentUser.isAnonymous) {
          setLojaAutenticada(false);
        }
        setCarregando(false);
      } catch (err) {
        console.error('Erro na autenticação Firebase:', err);
        setCarregando(false);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return;

    const colProdutos = collection(db, 'artifacts', appId, 'public', 'data', 'produtos');
    const colMesas = collection(db, 'artifacts', appId, 'public', 'data', 'mesas');
    const colPedidos = collection(db, 'artifacts', appId, 'public', 'data', 'pedidos');
    const colVendas = collection(db, 'artifacts', appId, 'public', 'data', 'vendas');

    let seedFeito = false;

    const unsubProdutos = onSnapshot(
      colProdutos,
      async (snap) => {
        if (snap.empty && !seedFeito) {
          seedFeito = true;
          if (!user.isAnonymous && lojaAutenticada) {
            try {
              const batch = writeBatch(db);
              PRODUTOS_INICIAIS.forEach((p) => {
                batch.set(doc(colProdutos), p);
              });
              await batch.commit();
            } catch (err) {
              console.error('Erro ao popular cardápio inicial:', err);
              setProdutos([]);
              setCarregando(false);
            }
          } else {
            setProdutos([]);
            setCarregando(false);
          }
          return;
        }
        const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        lista.sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR'));
        setProdutos(lista);
        setCarregando(false);
      },
      (err) => {
        console.error('Erro ao carregar produtos:', err);
        setCarregando(false);
      }
    );

    let seedMesasFeito = false;
    const unsubMesas = onSnapshot(
      colMesas,
      async (snap) => {
        if (snap.empty && !seedMesasFeito) {
          seedMesasFeito = true;
          if (!user.isAnonymous && lojaAutenticada) {
            try {
              const batch = writeBatch(db);
              for (let numero = 1; numero <= TOTAL_MESAS; numero += 1) {
                batch.set(doc(colMesas, `mesa-${numero}`), {
                  numero,
                  status: 'livre',
                  clienteNome: '',
                  atualizadoEm: Date.now(),
                });
              }
              await batch.commit();
            } catch (err) {
              console.error('Erro ao criar as mesas iniciais:', err);
              setMesas({});
              setCarregando(false);
            }
          } else {
            setMesas({});
            setCarregando(false);
          }
          return;
        }

        const mapa = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          mapa[data.numero] = { id: d.id, ...data };
        });
        setMesas(mapa);
      },
      (err) => console.error('Erro ao carregar mesas:', err)
    );

    const unsubPedidos = onSnapshot(
      colPedidos,
      (snap) => {
        const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        lista.sort((a, b) => (a.criadoEm || 0) - (b.criadoEm || 0));
        setPedidos(lista);
      },
      (err) => console.error('Erro ao carregar pedidos:', err)
    );

    const unsubVendas = onSnapshot(
      colVendas,
      (snap) => {
        const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        lista.sort((a, b) => (b.finalizadoEm || 0) - (a.finalizadoEm || 0));
        setVendas(lista);
      },
      (err) => console.error('Erro ao carregar vendas:', err)
    );

    return () => {
      unsubProdutos();
      unsubMesas();
      unsubPedidos();
      unsubVendas();
    };
  }, [user, lojaAutenticada]);

  // ============================================================================
  // LÓGICA DE LOGIN DA LOJA
  // ============================================================================
  const handleLoginLoja = async (e) => {
    e.preventDefault();
    setErroLogin('');

    if (bloqueadoAte > Date.now()) {
      const msg = `Acesso temporariamente bloqueado. Aguarde ${segundosRestantes} segundos.`;
      setErroLogin(msg);
      anunciar(msg, true);
      return;
    }

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        loginEmail.trim(),
        loginSenha
      );
      const tokenResult = await credential.user.getIdTokenResult(true);

      // A conta precisa receber a custom claim `staff: true` no Firebase Admin SDK.
      if (tokenResult.claims.staff !== true) {
        await signOut(auth);
        // O listener de autenticação recria a sessão anônima automaticamente.
        throw new Error('Esta conta não possui permissão para acessar o painel da loja.');
      }

      setUser(credential.user);
      setLojaAutenticada(true);
      setTentativasFalhas(0);
      setLoginSenha('');
      mostrarToast('Acesso autorizado! Bem-vindo ao Painel da Loja.');
    } catch (err) {
      console.error('Falha no login da loja:', err);
      const novasTentativas = tentativasFalhas + 1;
      setTentativasFalhas(novasTentativas);
      if (novasTentativas >= 5) {
        const ate = Date.now() + 30000;
        setBloqueadoAte(ate);
        setSegundosRestantes(30);
        const msg = 'Muitas tentativas incorretas. Por segurança, o login foi bloqueado por 30 segundos.';
        setErroLogin(msg);
        anunciar(msg, true);
      } else {
        const msg = err.code === 'auth/invalid-credential'
          ? `E-mail ou senha incorretos. Tentativa ${novasTentativas} de 5.`
          : (err.message || 'Não foi possível autenticar. Verifique sua conexão e tente novamente.');
        setErroLogin(msg);
        anunciar(msg, true);
      }
    }
  };

  const confirmarLogout = async () => {
    try {
      await signOut(auth);
      // O listener de autenticação recria a sessão anônima automaticamente.
      setLojaAutenticada(false);
      setModalConfirmarLogout(false);
      setModoSistema('cliente');
      mostrarToast('Você saiu do Painel da Loja com segurança.');
    } catch (err) {
      console.error('Erro ao sair da conta:', err);
      setErroLogin('Não foi possível encerrar a sessão. Tente novamente.');
    }
  };

  // ============================================================================
  // LÓGICA DO CARRINHO (COM SUPORTE A SIMPLES E COMPLETO)
  // ============================================================================
  const obterVersaoProduto = (produto) => {
    if (produto.tipoProduto !== 'composto') return 'unico';
    return versoesSelecionadas[produto.id] || 'simples';
  };

  const adicionarAoCarrinho = (produto) => {
    const versao = obterVersaoProduto(produto);
    const chaveItem = `${produto.id}__${versao}`;
    const precoAplicado =
      versao === 'completo'
        ? Number(produto.precoCompleto ?? produto.preco)
        : versao === 'simples'
        ? Number(produto.precoSimples ?? produto.preco)
        : Number(produto.preco);

    const rotuloVersao =
      versao === 'completo'
        ? 'Completo'
        : versao === 'simples'
        ? 'Simples'
        : null;

    const resumoAcompanhamentos =
      versao === 'completo'
        ? TEXTO_COMPLETO
        : versao === 'simples'
        ? TEXTO_SIMPLES
        : '';

    setCarrinho((prev) => {
      const existente = prev.find((i) => i.chaveItem === chaveItem);
      if (existente) {
        return prev.map((i) =>
          i.chaveItem === chaveItem
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          chaveItem,
          id: produto.id,
          nome: produto.nome,
          grupo: produto.grupo,
          versao: rotuloVersao,
          resumoAcompanhamentos,
          preco: precoAplicado,
          quantidade: 1,
        },
      ];
    });

    mostrarToast(
      `${produto.nome}${rotuloVersao ? ` (${rotuloVersao})` : ''} adicionado à comanda.`
    );
  };

  const alterarQuantidadeCarrinho = (chaveItem, delta) => {
    setCarrinho((prev) => {
      const item = prev.find((i) => i.chaveItem === chaveItem);
      if (!item) return prev;
      const novaQtd = item.quantidade + delta;
      if (novaQtd <= 0) {
        mostrarToast(`${item.nome} removido da comanda.`);
        return prev.filter((i) => i.chaveItem !== chaveItem);
      }
      anunciar(`Quantidade de ${item.nome} alterada para ${novaQtd}.`);
      return prev.map((i) =>
        i.chaveItem === chaveItem ? { ...i, quantidade: novaQtd } : i
      );
    });
  };

  const totalCarrinho = useMemo(
    () =>
      carrinho.reduce(
        (acc, item) => acc + Number(item.preco) * item.quantidade,
        0
      ),
    [carrinho]
  );

  const totalItensCarrinho = useMemo(
    () => carrinho.reduce((acc, item) => acc + item.quantidade, 0),
    [carrinho]
  );

  // Valida antes de abrir o Modal de Confirmação de Envio
  const solicitarConfirmacaoEnvio = (e) => {
    e.preventDefault();
    setErroPedido('');

    if (carrinho.length === 0) {
      const msg = 'Adicione pelo menos um item à comanda antes de enviar.';
      setErroPedido(msg);
      anunciar(msg, true);
      return;
    }

    const numMesa = parseInt(numeroMesaCliente, 10);
    if (!numMesa || numMesa < 1 || numMesa > TOTAL_MESAS) {
      const msg = `Selecione um número de mesa válido entre 1 e ${TOTAL_MESAS}.`;
      setErroPedido(msg);
      anunciar(msg, true);
      return;
    }

    if (!nomeCliente.trim()) {
      const msg = 'Informe o seu nome para identificar o pedido na mesa.';
      setErroPedido(msg);
      anunciar(msg, true);
      return;
    }

    setModalConfirmarEnvio(true);
  };

  const confirmarEnvioPedidoCozinha = async () => {
    if (!user) return;
    const numMesa = parseInt(numeroMesaCliente, 10);
    const nomeLimpo = nomeCliente.trim();
    const protocolo = gerarProtocolo();
    const agoraTs = Date.now();

    setEnviandoPedido(true);
    try {
      const mesaRef = doc(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'mesas',
        `mesa-${numMesa}`
      );
      await setDoc(mesaRef, {
        numero: numMesa,
        status: 'ocupada',
        clienteNome: nomeLimpo,
        atualizadoEm: agoraTs,
      });

      const colPedidos = collection(db, 'artifacts', appId, 'public', 'data', 'pedidos');
      await addDoc(colPedidos, {
        protocolo,
        mesa: numMesa,
        clienteNome: nomeLimpo,
        itens: carrinho.map((i) => ({
          id: i.id,
          nome: i.nome,
          versao: i.versao || null,
          resumoAcompanhamentos: i.resumoAcompanhamentos || '',
          preco: Number(i.preco),
          quantidade: i.quantidade,
          grupo: i.grupo,
        })),
        total: totalCarrinho,
        status: 'Pendente',
        criadoEm: agoraTs,
      });

      setPedidoConfirmadoInfo({
        protocolo,
        mesa: numMesa,
        clienteNome: nomeLimpo,
        horario: formatarHora(agoraTs),
        itens: [...carrinho],
        total: totalCarrinho,
      });
      setCarrinho([]);
      setModalConfirmarEnvio(false);
      mostrarToast(`Pedido ${protocolo} enviado para a cozinha!`);
    } catch (err) {
      console.error('Erro ao enviar pedido:', err);
      setErroPedido('Não foi possível enviar o pedido. Tente novamente.');
      setModalConfirmarEnvio(false);
    } finally {
      setEnviandoPedido(false);
    }
  };

  // ============================================================================
  // COZINHA E GARÇOM
  // ============================================================================
  const avancarStatusPedido = async (pedido) => {
    if (!user) return;
    const proximoStatus =
      pedido.status === 'Pendente' ? 'Em Preparo' : 'Pronto';
    try {
      const ref = doc(db, 'artifacts', appId, 'public', 'data', 'pedidos', pedido.id);
      await updateDoc(ref, { status: proximoStatus });
      mostrarToast(`Mesa ${pedido.mesa} atualizada para: ${proximoStatus}.`);
    } catch (err) {
      console.error('Erro ao atualizar status:', err);
    }
  };

  const pedidosDaMesaSelecionada = useMemo(() => {
    if (!mesaSelecionadaGarcom) return [];
    return pedidos.filter((p) => p.mesa === mesaSelecionadaGarcom);
  }, [pedidos, mesaSelecionadaGarcom]);

  const totalMesaSelecionada = useMemo(
    () =>
      pedidosDaMesaSelecionada.reduce(
        (acc, p) => acc + (Number(p.total) || 0),
        0
      ),
    [pedidosDaMesaSelecionada]
  );

  const valorRecebidoNum = parseFloat(String(valorRecebido).replace(',', '.'));
  const trocoCalculado =
    formaPagamento === 'Dinheiro' && !isNaN(valorRecebidoNum)
      ? valorRecebidoNum - totalMesaSelecionada
      : 0;

  const solicitarConfirmacaoFechamentoMesa = () => {
    setErroPagamento('');
    if (formaPagamento === 'Dinheiro') {
      if (isNaN(valorRecebidoNum) || valorRecebidoNum < totalMesaSelecionada) {
        const msg = `O valor recebido deve ser igual ou maior que ${formatarMoeda(
          totalMesaSelecionada
        )}.`;
        setErroPagamento(msg);
        anunciar(msg, true);
        return;
      }
    }
    setModalConfirmarFechamentoMesa(true);
  };

  const confirmarFechamentoMesa = async () => {
    if (!user || !mesaSelecionadaGarcom) return;
    setFinalizandoMesa(true);
    try {
      const itensConsolidados = [];
      pedidosDaMesaSelecionada.forEach((p) => {
        (p.itens || []).forEach((it) => itensConsolidados.push(it));
      });

      const mesaInfo = mesas[mesaSelecionadaGarcom] || {};
      const colVendas = collection(db, 'artifacts', appId, 'public', 'data', 'vendas');
      await addDoc(colVendas, {
        mesa: mesaSelecionadaGarcom,
        clienteNome: mesaInfo.clienteNome || 'Cliente',
        itens: itensConsolidados,
        total: totalMesaSelecionada,
        formaPagamento,
        valorRecebido:
          formaPagamento === 'Dinheiro' ? valorRecebidoNum : totalMesaSelecionada,
        troco: formaPagamento === 'Dinheiro' ? Math.max(0, trocoCalculado) : 0,
        finalizadoEm: Date.now(),
      });

      const batch = writeBatch(db);
      pedidosDaMesaSelecionada.forEach((p) => {
        batch.delete(doc(db, 'artifacts', appId, 'public', 'data', 'pedidos', p.id));
      });
      batch.set(
        doc(db, 'artifacts', appId, 'public', 'data', 'mesas', `mesa-${mesaSelecionadaGarcom}`),
        {
          numero: mesaSelecionadaGarcom,
          status: 'livre',
          clienteNome: '',
          atualizadoEm: Date.now(),
        }
      );
      await batch.commit();

      mostrarToast(
        `Mesa ${mesaSelecionadaGarcom} fechada (${formaPagamento}) e liberada!`
      );
      setModalConfirmarFechamentoMesa(false);
      setMesaSelecionadaGarcom(null);
      setValorRecebido('');
      setFormaPagamento('PIX');
    } catch (err) {
      console.error('Erro ao fechar mesa:', err);
      setErroPagamento('Erro ao registrar o fechamento. Tente novamente.');
    } finally {
      setFinalizandoMesa(false);
    }
  };

  // ============================================================================
  // CADASTRO / EDIÇÃO DE PRODUTOS (COM UPLOAD DE IMAGEM E TIPO COMPOSTO)
  // ============================================================================
  const abrirModalNovoProduto = () => {
    setProdutoEditando(null);
    setErroFormProduto('');
    setFormProduto({
      nome: '',
      descricao: '',
      grupo: 'Produtos',
      tipoProduto: 'composto',
      preco: '',
      precoSimples: '',
      precoCompleto: '',
      imagem: '',
    });
    setModalProdutoAberto(true);
  };

  const abrirModalEditarProduto = (prod) => {
    setProdutoEditando(prod);
    setErroFormProduto('');
    setFormProduto({
      nome: prod.nome || '',
      descricao: prod.descricao || '',
      grupo: prod.grupo || 'Produtos',
      tipoProduto: prod.tipoProduto || 'unico',
      preco: String(prod.preco || ''),
      precoSimples: String(prod.precoSimples ?? prod.preco ?? ''),
      precoCompleto: String(prod.precoCompleto ?? prod.preco ?? ''),
      imagem: prod.imagem || '',
    });
    setModalProdutoAberto(true);
  };

  const handleUploadImagem = async (e) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    setErroFormProduto('');
    setProcessandoImagem(true);
    try {
      const base64 = await comprimirImagemParaBase64(arquivo);
      setFormProduto((prev) => ({ ...prev, imagem: base64 }));
      mostrarToast('Imagem anexada e otimizada com sucesso.');
    } catch (err) {
      setErroFormProduto(err.message || 'Erro ao processar a imagem.');
      anunciar('Erro ao processar a imagem selecionada.', true);
    } finally {
      setProcessandoImagem(false);
      if (inputFileRef.current) inputFileRef.current.value = '';
    }
  };

  const salvarProduto = async (e) => {
    e.preventDefault();
    if (!user) return;
    setErroFormProduto('');

    if (!formProduto.nome.trim()) {
      setErroFormProduto('Informe o nome do produto.');
      return;
    }

    let dados;
    if (formProduto.tipoProduto === 'composto') {
      const pSimples = parseFloat(String(formProduto.precoSimples).replace(',', '.'));
      const pCompleto = parseFloat(String(formProduto.precoCompleto).replace(',', '.'));
      if (isNaN(pSimples) || pSimples <= 0 || isNaN(pCompleto) || pCompleto <= 0) {
        setErroFormProduto(
          'Informe valores válidos para a versão Simples e para a versão Completo.'
        );
        return;
      }
      dados = {
        nome: formProduto.nome.trim(),
        descricao: formProduto.descricao.trim(),
        grupo: formProduto.grupo,
        tipoProduto: 'composto',
        preco: pSimples,
        precoSimples: pSimples,
        precoCompleto: pCompleto,
        imagem: formProduto.imagem || '',
      };
    } else {
      const pUnico = parseFloat(String(formProduto.preco).replace(',', '.'));
      if (isNaN(pUnico) || pUnico <= 0) {
        setErroFormProduto('Informe um valor válido para o produto.');
        return;
      }
      dados = {
        nome: formProduto.nome.trim(),
        descricao: formProduto.descricao.trim(),
        grupo: formProduto.grupo,
        tipoProduto: 'unico',
        preco: pUnico,
        precoSimples: pUnico,
        precoCompleto: pUnico,
        imagem: formProduto.imagem || '',
      };
    }

    try {
      if (produtoEditando) {
        await updateDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'produtos', produtoEditando.id),
          dados
        );
        mostrarToast(`Produto "${dados.nome}" atualizado no cardápio!`);
      } else {
        await addDoc(
          collection(db, 'artifacts', appId, 'public', 'data', 'produtos'),
          dados
        );
        mostrarToast(`Produto "${dados.nome}" cadastrado com sucesso!`);
      }
      setModalProdutoAberto(false);
    } catch (err) {
      console.error('Erro ao salvar produto:', err);
      setErroFormProduto('Erro ao salvar o produto. Tente novamente.');
    }
  };

  const confirmarRemocaoProduto = async () => {
    if (!user || !modalConfirmarExclusao) return;
    try {
      await deleteDoc(
        doc(db, 'artifacts', appId, 'public', 'data', 'produtos', modalConfirmarExclusao.id)
      );
      mostrarToast(`Produto "${modalConfirmarExclusao.nome}" removido do cardápio.`);
      setModalConfirmarExclusao(null);
    } catch (err) {
      console.error('Erro ao remover produto:', err);
    }
  };

  // ============================================================================
  // INDICADORES DA SEMANA (ADMINISTRAÇÃO)
  // ============================================================================
  const dadosSemana = useMemo(() => {
    const seteDiasAtras = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const vendasSemana = vendas.filter((v) => (v.finalizadoEm || 0) >= seteDiasAtras);

    const faturamentoTotal = vendasSemana.reduce((acc, v) => acc + (Number(v.total) || 0), 0);
    const totalPedidos = vendasSemana.length;
    const ticketMedio = totalPedidos > 0 ? faturamentoTotal / totalPedidos : 0;

    const mapaProdutos = {};
    vendasSemana.forEach((v) => {
      (v.itens || []).forEach((it) => {
        const rotulo = it.versao ? `${it.nome} (${it.versao})` : it.nome;
        if (!mapaProdutos[rotulo]) {
          mapaProdutos[rotulo] = { nome: rotulo, quantidade: 0, faturamento: 0 };
        }
        mapaProdutos[rotulo].quantidade += Number(it.quantidade) || 0;
        mapaProdutos[rotulo].faturamento +=
          (Number(it.preco) || 0) * (Number(it.quantidade) || 0);
      });
    });

    const rankingProdutos = Object.values(mapaProdutos)
      .sort((a, b) => b.quantidade - a.quantidade)
      .slice(0, 8);
    const maxQtd = rankingProdutos.length > 0 ? rankingProdutos[0].quantidade : 1;

    const mapaPagamentos = {};
    FORMAS_PAGAMENTO.forEach((fp) => {
      mapaPagamentos[fp] = { forma: fp, total: 0, quantidade: 0 };
    });
    vendasSemana.forEach((v) => {
      const fp = v.formaPagamento || 'PIX';
      if (!mapaPagamentos[fp]) mapaPagamentos[fp] = { forma: fp, total: 0, quantidade: 0 };
      mapaPagamentos[fp].total += Number(v.total) || 0;
      mapaPagamentos[fp].quantidade += 1;
    });

    return {
      faturamentoTotal,
      totalPedidos,
      ticketMedio,
      rankingProdutos,
      maxQtd,
      pagamentos: Object.values(mapaPagamentos),
    };
  }, [vendas]);

  // ============================================================================
  // FILTRO DO CARDÁPIO
  // ============================================================================
  const produtosFiltrados = useMemo(() => {
    const termo = buscaCardapio.trim().toLowerCase();
    return produtos.filter((p) => {
      if (p.grupo !== grupoSelecionado) return false;
      if (!termo) return true;
      return (
        (p.nome || '').toLowerCase().includes(termo) ||
        (p.descricao || '').toLowerCase().includes(termo)
      );
    });
  }, [produtos, grupoSelecionado, buscaCardapio]);

  // ============================================================================
  // IDENTIDADE VISUAL (ESPETARIA ARTESANAL vs ALTO CONTRASTE WCAG AAA)
  // ============================================================================
  const tema = altoContraste
    ? {
        bgPagina: 'bg-black text-white',
        bgCard: 'bg-black border-2 border-yellow-400 text-white',
        bgHeader: 'bg-black border-b-2 border-yellow-400 text-white',
        textoSuave: 'text-yellow-300',
        botaoPrimario:
          'bg-yellow-400 text-black font-bold hover:bg-yellow-300 border-2 border-yellow-400',
        botaoSecundario:
          'bg-black text-yellow-400 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold',
        input:
          'bg-black text-white border-2 border-yellow-400 placeholder-gray-400',
        comanda: 'bg-black border-2 border-dashed border-yellow-400 text-white',
      }
    : {
        bgPagina: 'bg-[#FAF6EE] text-[#181412]',
        bgCard: 'bg-white border border-[#E5DAC8] text-[#181412] shadow-sm',
        bgHeader: 'bg-[#181412] text-[#FAF6EE] border-b-2 border-[#9A1C1C]',
        textoSuave: 'text-[#574D46]',
        botaoPrimario:
          'bg-[#9A1C1C] text-[#FAF6EE] font-semibold hover:bg-[#7F1515] shadow-sm',
        botaoSecundario:
          'bg-[#F2E9DA] text-[#181412] border border-[#D8C8B0] hover:bg-[#E7D9C3] font-semibold',
        input:
          'bg-white text-[#181412] border border-[#CFC1AC] placeholder-[#7A6E65]',
        comanda:
          'bg-[#FFFDF8] border-2 border-dashed border-[#C26D1F]/60 text-[#181412] shadow-md',
      };

  
  // Dependências explicitamente entregues às telas e componentes de interface.
  const viewProps = { AlertTriangle, Banknote, BarChart3, Check, CheckCircle2, ChefHat, ClipboardList, Clock, Coffee, Contrast, CreditCard, Edit3, Eye, EyeOff, FORMAS_PAGAMENTO, GRUPOS_CARDAPIO, ImageIcon, Lock, LogOut, LogoLtEspetos, Minus, Plus, QrCode, Receipt, Search, ShieldCheck, ShoppingBag, Soup, TEXTO_COMPLETO, TEXTO_SIMPLES, TOTAL_MESAS, Trash2, TrendingUp, Type, Upload, Users, Utensils, X, abaLoja, abrirModalEditarProduto, abrirModalNovoProduto, adicionarAoCarrinho, agora, alterarQuantidadeCarrinho, altoContraste, anunciar, avancarStatusPedido, bloqueadoAte, buscaCardapio, calcularTempoDecorrido, carrinho, confirmarEnvioPedidoCozinha, confirmarFechamentoMesa, confirmarLogout, confirmarRemocaoProduto, dadosSemana, enviandoPedido, erroFormProduto, erroLogin, erroPagamento, erroPedido, finalizandoMesa, formProduto, formaPagamento, formatarHora, formatarMoeda, grupoSelecionado, handleLoginLoja, handleUploadImagem, inputFileRef, inputNomeProdutoRef, loginEmail, loginSenha, mesaSelecionadaGarcom, mesas, modalConfirmarExclusao, modoSistema, mostrarSenha, mostrarToast, nomeCliente, numeroMesaCliente, obterVersaoProduto, pedidoConfirmadoInfo, pedidos, pedidosDaMesaSelecionada, processandoImagem, produtoEditando, produtos, produtosFiltrados, salvarProduto, segundosRestantes, setAbaLoja, setAltoContraste, setBuscaCardapio, setCarrinho, setErroPagamento, setErroPedido, setEscalaFonte, setFormProduto, setFormaPagamento, setGrupoSelecionado, setLoginEmail, setLoginSenha, setMesaSelecionadaGarcom, setModalConfirmarEnvio, setModalConfirmarExclusao, setModalConfirmarFechamentoMesa, setModalConfirmarLimparComanda, setModalConfirmarLogout, setModalProdutoAberto, setModoSistema, setMostrarSenha, setNomeCliente, setNumeroMesaCliente, setPedidoConfirmadoInfo, setValorRecebido, setVersoesSelecionadas, solicitarConfirmacaoEnvio, solicitarConfirmacaoFechamentoMesa, tema, toasts, totalCarrinho, totalItensCarrinho, totalMesaSelecionada, trocoCalculado, valorRecebido, valorRecebidoNum };

return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${tema.bgPagina}`}
      style={{
        fontSize: `${escalaFonte}%`,
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      {/* Regiões ARIA-LIVE */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {anuncioPolite}
      </div>
      <div className="sr-only" aria-live="assertive" aria-atomic="true">
        {anuncioAssertive}
      </div>

      {/* TOASTS ACESSÍVEIS */}
      <ToastViewport {...viewProps} />

      {/* BARRA DE ACESSIBILIDADE FIXA NO TOPO */}
      <AccessibilityBar {...viewProps} />

      {/* CABEÇALHO PRINCIPAL */}
      <AppHeader {...viewProps} />

      {/* CONTEÚDO PRINCIPAL */}
      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 focus:outline-none"
      >
        {carregando ? (
          <div role="status" className="py-20 text-center space-y-3">
            <p className="text-lg font-semibold">
              Acendendo a brasa e carregando o cardápio do LT Espetos...
            </p>
          </div>
        ) : modoSistema === 'cliente' ? (
          /* ================================================================
             ÁREA DO CLIENTE
             ================================================================ */
          <CustomerArea {...viewProps} />
        ) : !lojaAutenticada ? (
          /* ================================================================
             TELA DE LOGIN SEGURO PARA O PAINEL DA LOJA
             ================================================================ */
          <StoreLogin {...viewProps} />
        ) : (
          /* ================================================================
             PAINEL DA LOJA (AUTENTICADO)
             ================================================================ */
          <StoreDashboard {...viewProps} />
        )}
      </main>

      {/* ====================================================================
          MODAL: CADASTRO / EDIÇÃO DE PRODUTO (UPLOAD DE IMAGEM + COMPOSTO)
          ==================================================================== */}
      {modalProdutoAberto && (
        <ProductModal {...viewProps} />
      )}

      {/* MODAL 1: CONFIRMAR ENVIO DO PEDIDO PARA A COZINHA */}
      {modalConfirmarEnvio && (
        <ConfirmSendDialog {...viewProps} />
      )}

      {/* MODAL 2: CONFIRMAR LIMPEZA DA COMANDA */}
      {modalConfirmarLimparComanda && (
        <ConfirmClearDialog {...viewProps} />
      )}

      {/* MODAL 3: CONFIRMAR FECHAMENTO DA MESA PELO GARÇOM */}
      {modalConfirmarFechamentoMesa && (
        <ConfirmCloseTableDialog {...viewProps} />
      )}

      {/* MODAL 4: CONFIRMAR EXCLUSÃO DE PRODUTO */}
      {modalConfirmarExclusao && (
        <ConfirmDeleteProductDialog {...viewProps} />
      )}

      {/* MODAL 5: CONFIRMAR SAÍDA (LOGOUT) DA LOJA */}
      {modalConfirmarLogout && (
        <ConfirmLogoutDialog {...viewProps} />
      )}

      {/* RODAPÉ */}
      <AppFooter altoContraste={altoContraste} />

      {/* WIDGET OFICIAL DO VLIBRAS */}
      <div vw="true" className="enabled">
        <div vw-access-button="true" className="active" />
        <div vw-plugin-wrapper="true">
          <div className="vw-plugin-top-wrapper" />
        </div>
      </div>
    </div>
  );
}