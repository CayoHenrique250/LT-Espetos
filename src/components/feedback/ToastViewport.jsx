import React from 'react';

export default function ToastViewport(props) {
  const { CheckCircle2, altoContraste, toasts } = props;
  return (
    <div
            aria-live="polite"
            className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
          >
            {toasts.map((t) => (
              <div
                key={t.id}
                role="status"
                className={`pointer-events-auto rounded-xl px-4 py-3 shadow-lg border flex items-center gap-2.5 text-sm font-semibold ${
                  altoContraste
                    ? 'bg-yellow-400 text-black border-white'
                    : t.tipo === 'erro'
                    ? 'bg-[#9A1C1C] text-white border-red-900'
                    : 'bg-[#181412] text-[#FAF6EE] border-[#C26D1F]'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>{t.mensagem}</span>
              </div>
            ))}
          </div>
  );
}
