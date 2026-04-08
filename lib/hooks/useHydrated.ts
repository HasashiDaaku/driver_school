"use client";

import { useState, useEffect } from "react";

/**
 * useHydrated — A production-ready hook to prevent Next.js hydration mismatches
 * when using persistent state (localStorage, sessionStorage) or browser-only APIs.
 * 
 * Returns true once the component has successfully mounted on the client.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
