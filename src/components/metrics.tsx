"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function Metrics() {
  const path = usePathname();
  useEffect(() => {
    fetch("/api/metrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
      keepalive: true,
    }).catch(() => {});
  }, [path]);
  return null;
}
