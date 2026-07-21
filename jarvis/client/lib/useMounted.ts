import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/**
 * Hydration-safe "am I on the client?" flag.
 * Returns false during SSR/first paint, true after hydration —
 * without the setState-in-effect pattern the React Compiler forbids.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}
