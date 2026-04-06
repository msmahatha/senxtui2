"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Always use the "un-scrolled" style on SSR; after mount the effect fires and
  // updates state which triggers a normal (non-hydration) re-render.
  const scrolled = mounted && isScrolled;

  return (
    <>
      {/* Scroll progress bar – suppressed so the width attr doesn't cause a mismatch */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.8)] z-[60] transition-all duration-150 ease-out"
        style={{ width: mounted ? `${scrollProgress}%` : "0%" }}
        suppressHydrationWarning
      />

      <nav className="fixed top-4 left-0 right-0 w-full z-50 flex justify-center px-4">
        {/* suppressHydrationWarning on this div covers the inline-style mismatch */}
        <div
          className="w-full max-w-5xl flex items-center justify-between rounded-full px-5 py-3 transition-all duration-300"
          style={{
            background: scrolled ? "rgba(9,9,9,0.95)" : "rgba(9,9,9,0.85)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
          suppressHydrationWarning
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group relative cursor-pointer z-50">
            <div className="relative overflow-hidden group-hover:scale-105 transition-all duration-500 w-[80px] sm:w-[100px]">
              <Image
                src="/logo.png"
                alt="Sense-XT Logo"
                width={180}
                height={54}
                className="object-contain w-full h-auto"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 ml-8">
            <ul className="flex items-center gap-6 text-[15px] font-medium text-white/90 whitespace-nowrap">
              <li>
                <div className="relative group">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                    aria-haspopup="true"
                  >
                    Our Services
                    <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className="absolute left-0 mt-3 w-48 rounded-xl border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl p-2 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <Link href="/rnd" className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors">R&D</Link>
                    <Link href="/product" className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors">Product</Link>
                  </div>
                </div>
              </li>
              <li>
                <div className="relative group">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                    aria-haspopup="true"
                  >
                    Insights
                    <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div className="absolute left-0 mt-3 w-48 rounded-xl border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl p-2 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <Link href="/about" className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors">About</Link>
                    <Link href="/publications" className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors">Publications</Link>
                    <Link href="/blogs" className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors">Blogs</Link>
                  </div>
                </div>
              </li>
              <li>
                <Link href="/career" className="hover:text-white transition-colors cursor-pointer">Careers</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors cursor-pointer">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="hidden lg:flex items-center justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#D4AF37] bg-transparent px-5 py-2 text-[15px] font-medium text-white hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
              >
                Hire Sense-XT Today
              </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden flex flex-col items-center justify-center gap-1 p-2 rounded-full border border-white/15 bg-black/30 hover:bg-white/5 transition-colors cursor-none z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`block w-[18px] h-0.5 bg-white transition-transform duration-300 origin-center ${isMobileMenuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`block w-[18px] h-0.5 bg-white transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`block w-[18px] h-0.5 bg-white transition-transform duration-300 origin-center ${isMobileMenuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-2xl flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-full max-w-md px-8 flex flex-col items-center gap-6 text-xl font-bold tracking-wide uppercase text-white/85">
          <Link onClick={() => setIsMobileMenuOpen(false)} href="/" className="hover:text-cyan-400 transition-colors cursor-none">Home</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} href="/rnd" className="hover:text-cyan-400 transition-colors cursor-none">R&D</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} href="/product" className="hover:text-cyan-400 transition-colors cursor-none">Product</Link>
          <Link onClick={() => setIsMobileMenuOpen(false)} href="/contact" className="text-cyan-300 border border-cyan-400/70 bg-cyan-500/10 px-8 py-3 mt-2 rounded-full hover:bg-cyan-400/15 transition-colors cursor-none">Contact</Link>

          <div className="w-full mt-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center">
            <p className="text-xs tracking-[0.25em] text-white/50 mb-4">INSIGHTS</p>
            <div className="flex flex-col gap-4 text-base font-semibold tracking-[0.1em]">
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/about" className="hover:text-cyan-400 transition-colors cursor-none">About</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/publications" className="hover:text-cyan-400 transition-colors cursor-none">Publications</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/blogs" className="hover:text-cyan-400 transition-colors cursor-none">Blogs</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/career" className="hover:text-cyan-400 transition-colors cursor-none">Career</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
