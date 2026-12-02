"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TemplateSwitcher() {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const isMau2 = pathname === "/mau-2";
  const isMau3 = pathname === "/mau-3";
  const isMau1 = !isMau2 && !isMau3;

  useEffect(() => {
    setSearch(window.location.search);
  }, [pathname]);

  const withSearch = (path: string) => (search ? `${path}${search}` : path);

  return (
    <div className="fixed top-3 left-3 z-40 flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-md p-1 text-[11px] sm:text-xs text-white shadow-lg border border-white/15">
      <Link
        href={withSearch("/mau-1")}
        className={`px-2.5 py-1 rounded-full transition ${
          isMau1 ? "bg-[#83040d] font-semibold" : "hover:bg-white/10 opacity-80"
        }`}
      >
        Mẫu 1
      </Link>
      <Link
        href={withSearch("/mau-2")}
        className={`px-2.5 py-1 rounded-full transition ${
          isMau2 ? "bg-[#ad616d] font-semibold" : "hover:bg-white/10 opacity-80"
        }`}
      >
        Mẫu 2
      </Link>
      <Link
        href={withSearch("/mau-3")}
        className={`px-2.5 py-1 rounded-full transition ${
          isMau3 ? "bg-[#9c302d] font-semibold" : "hover:bg-white/10 opacity-80"
        }`}
      >
        Mẫu 3
      </Link>
    </div>
  );
}
