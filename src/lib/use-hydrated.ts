import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, true afterwards: gate browser-only APIs on it. */
export const useHydrated = () =>
  useSyncExternalStore(subscribe, () => true, () => false);
