"use client";

import AOS from "aos";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AosProvider() {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  // Client-side navigation swaps the DOM without a page load, so re-scan it.
  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return null;
}
