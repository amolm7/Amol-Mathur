"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/** True only after the component has mounted on the client — avoids hydration mismatches. */
export function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}
