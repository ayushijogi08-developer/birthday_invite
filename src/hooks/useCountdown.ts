import { useEffect, useState } from 'react';
import { getCountdown, type CountdownState } from '../utils/inviteHelpers';

export function useCountdown(targetIsoDate: string): CountdownState {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(targetIsoDate)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(targetIsoDate));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetIsoDate]);

  return countdown;
}
