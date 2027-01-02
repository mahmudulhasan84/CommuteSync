"use client";

import { useEffect, useState } from "react";

const AUTH_CACHE_KEY = "cs-auth-user-cache";

function readCachedGender(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(AUTH_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { user?: { gender?: string } | null };
    return parsed?.user?.gender ?? null;
  } catch {
    return null;
  }
}

export function useIsFemale(): boolean {
  const [isFemale, setIsFemale] = useState(false);

  useEffect(() => {
    let active = true;

    const check = () => {
      const cached = readCachedGender();
      if (cached) {
        if (active) setIsFemale(cached === "FEMALE");
        return;
      }
      fetch("/api/auth/me", { cache: "no-store" })
        .then(async (res) => {
          if (!res.ok) return null;
          const data = (await res.json()) as { user?: { gender?: string } };
          return data.user?.gender ?? null;
        })
        .then((g) => {
          if (active) setIsFemale(g === "FEMALE");
        })
        .catch(() => {
          if (active) setIsFemale(false);
        });
    };

    check();
    window.addEventListener("cs-auth-changed", check);
    return () => {
      active = false;
      window.removeEventListener("cs-auth-changed", check);
    };
  }, []);

  return isFemale;
}
