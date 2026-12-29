import { useEffect, useState } from 'react';

/** Retorna o horário atual e o atualiza em intervalos regulares. */
export default function useCurrentTime(intervalMs = 30000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(intervalId);
  }, [intervalMs]);

  return now;
}
