import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ToastViewport({ altoContraste, toasts = [], onDismiss }) {
  if (toasts.length === 0) return null;
  const toast = toasts[toasts.length - 1];
  const erro = toast.tipo === 'erro';

  return (
    <div
      aria-live={erro ? 'assertive' : 'polite'}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-5 cursor-pointer"
      onClick={() => onDismiss?.()}
      aria-label="Fechar aviso"
    >
      <div
        role={erro ? 'alert' : 'status'}
        onClick={(event) => event.stopPropagation()}
        className={`cursor-default w-full max-w-xl rounded-2xl border-2 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-2xl animate-[fadeIn_.2s_ease-out] ${
          altoContraste
            ? 'bg-black border-yellow-400 text-yellow-200'
            : erro
            ? 'bg-white border-[#9A1C1C] text-[#7F1515]'
            : 'bg-[#181412] border-[#C26D1F] text-[#FAF6EE]'
        }`}
      >
        {erro ? (
          <AlertCircle className="h-12 w-12 mx-auto mb-4" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-[#C26D1F]" aria-hidden="true" />
        )}
        <p className="text-lg sm:text-xl font-bold leading-relaxed">{toast.mensagem}</p>
      </div>
    </div>
  );
}
