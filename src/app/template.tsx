"use client";
import { useEffect, useState, type ReactNode } from "react";

let visited = false;
/** Pages fade in when moving around the site. The first page is shown at once. */
export default function Template({ children }: { children: ReactNode }) {
  const [fade] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return <main id="main" className={fade ? "page" : undefined}>{children}</main>;
}
