"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Matches", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Rankings", href: "/rankings" },
  { label: "Stats", href: "/stats" },
  { label: "Players", href: "/players" },
];

export function Navbar({ liveCount = 0 }: { liveCount?: number }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#0d0e13]/90 backdrop-blur-md border-b border-[#2a2b38]"
          : "bg-[#0d0e13] border-b border-[#2a2b38]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-[#ff4655] font-bold text-xl tracking-tight">
            VLR
          </span>
          <span className="text-[#e8e9f0] font-bold text-xl tracking-tight">
            .gg
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm text-[#9899a8] hover:text-[#e8e9f0] hover:bg-[#1a1b24] rounded-md transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Live indicator */}
        {liveCount > 0 && (
          <div className="flex items-center gap-2 text-xs text-[#9899a8] shrink-0">
            <span className="live-dot" />
            <span>
              <span className="text-[#ff4655] font-medium">{liveCount}</span>
              {" "}live
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
