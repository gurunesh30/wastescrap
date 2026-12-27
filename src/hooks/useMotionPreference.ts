import { useEffect, useState } from 'react';

/**
 * Tracks whether animated WebGL / continuous motion is allowed.
 * Starts false on initial render to keep first paint static and predictable,
 * then syncs with the user's prefers-reduced-motion preference.
 */
export function useMotionPreference(): boolean {
  const [motionOK, setMotionOK] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionOK(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return motionOK;
}
