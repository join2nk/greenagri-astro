"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function SiteHeader() {
  const pathname = usePathname();
  // The key remounts the nav on each page so its entry animation replays.
  return <Navbar key={pathname} animate={pathname === "/"} />;
}
