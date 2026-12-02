"use client";

import { useEffect, useState } from "react";

export type SideFilter = "groom" | "bride" | null;

/**
 * Reads `?nha-trai` / `?nha-gai` (or `?side=nha-trai` / `?side=nha-gai`)
 * from the browser URL so templates can show a single family card or both.
 */
export function useSideFilter(): SideFilter {
  const [side, setSide] = useState<SideFilter>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sideParam = params.get("side")?.toLowerCase();
    const hasGroom = params.has("nha-trai") || sideParam === "nha-trai";
    const hasBride = params.has("nha-gai") || sideParam === "nha-gai";

    if (hasGroom && !hasBride) {
      setSide("groom");
    } else if (hasBride && !hasGroom) {
      setSide("bride");
    } else {
      setSide(null);
    }
  }, []);

  return side;
}

export function matchesSideFilter(id: string, filter: SideFilter): boolean {
  if (!filter) return true;
  if (filter === "groom") return id.includes("groom");
  return id.includes("bride");
}
