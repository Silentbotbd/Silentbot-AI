"use client";

// Keep the existing wrapper and children unchanged; no capture or replay.
import type { ReactNode } from "react";

export default function MyStatsig({ children }: { children: ReactNode }) {
  return children;
}
