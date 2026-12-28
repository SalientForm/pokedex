import { useCallback, useEffect, useRef, useState } from 'react';
import { useBlocker } from 'react-router';

/**
 * Holds a navigation away from `urlBase` for `delay` ms, so the page can play its exit animation while `status` is
 * 'pending'. Once the exit has started, other navigations are not blocked. If one of them lands before the exit ends
 * and the router resets the blocker, the exit is abandoned and `status` goes back to 'idle', so the page shows again.
 */
export function useDelayNavigate(delay = 500, urlBase: string, enabled = true) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'complete'>('idle');
  const exitTimeoutId = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const exitFired = useRef(false);
  const blocker = useBlocker(({ nextLocation }) => {
    // Once the exit has started, do not block any later navigation.
    return enabled && nextLocation && nextLocation.pathname.indexOf(urlBase) === -1 && !exitTimeoutId.current;
  });

  const startTimeout = useCallback(() => {
    if (!exitTimeoutId.current && blocker.state === 'blocked') {
      setStatus('pending');
      exitFired.current = false;
      exitTimeoutId.current = setTimeout(() => {
        exitFired.current = true;
        if (blocker.state === 'blocked' && blocker.proceed) {
          blocker.proceed();
        }
        // reset is required to prevent multiple instances of blocker
        if (blocker.reset) {
          blocker.reset();
        }

        setStatus('complete');
      }, delay);
    }
  }, [blocker, delay]);

  useEffect(() => {
    startTimeout();
    return () => {
      // The blocker changed before the exit ended (another navigation landed): abandon the exit.
      if (exitTimeoutId.current && !exitFired.current) {
        clearTimeout(exitTimeoutId.current);
        exitTimeoutId.current = undefined;
        setStatus('idle');
      }
    };
  }, [blocker, startTimeout, urlBase]);

  return [status];
}
