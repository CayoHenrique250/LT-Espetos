export const formatarMoeda = (valor) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor) || 0);

export const formatarHora = (timestamp) => {
  if (!timestamp) return '--:--';
  return new Date(timestamp).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calcularTempoDecorrido = (timestamp, agora) => {
  if (!timestamp) return 'agora';
  const diffMin = Math.max(0, Math.floor((agora - timestamp) / 60000));
  if (diffMin === 0) return 'agora mesmo';
  if (diffMin === 1) return 'há 1 min';
  return `há ${diffMin} min`;
};

export const gerarProtocolo = () =>
  'LT-' + Math.floor(1000 + Math.random() * 9000);
