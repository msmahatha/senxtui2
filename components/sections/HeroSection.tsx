"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { AetherFlowBackground } from "./AetherFlowBackground";

const BRAND_TEAL = "#2BC8B7";
const BRAND_GOLD = "#D4AF37";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const contentY       = useTransform(scrollYProgress, [0, 0.45], ["0%", "-12%"]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* ── AetherFlow interactive particle background ─────────────────────── */}
      <AetherFlowBackground />

      {/* ── Glassmorphism content card ─────────────────────────────────────── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto w-full"
      >
        {/*
          80 % glassmorphism panel:
          - bg-black/20   → very light tint so particles show through
          - backdrop-blur-2xl  → heavy blur for the frosted glass look
          - border with white/20  → subtle rim light
          - inner highlight via box-shadow
        */}
        <div
          className="w-full rounded-3xl px-10 py-14 md:px-16 md:py-20 flex flex-col items-center relative overflow-hidden"
          style={{
            /* 80% glassmorphism — clearly visible frosted card */
            background: "rgba(8, 8, 18, 0.55)",
            backdropFilter: "blur(40px) saturate(180%)",
            WebkitBackdropFilter: "blur(40px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            boxShadow: [
              "inset 0 1px 0 rgba(255,255,255,0.14)",   /* top rim highlight */
              "inset 0 -1px 0 rgba(43,200,183,0.10)",    /* bottom brand-teal tint */
              "0 0 0 1px rgba(212,175,55,0.16)",         /* outer brand-gold bloom */
              "0 32px 80px rgba(0,0,0,0.65)",            /* depth shadow */
              "0 8px 32px rgba(43,200,183,0.08)",        /* soft brand aura */
            ].join(", "),
          }}
        >
          {/* Inner gradient overlay for depth */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(43,200,183,0.04) 48%, rgba(212,175,55,0.04) 100%)",
            }}
          />
          {/* ── Main headline ─────────────────────────────────────────────── */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="font-extrabold tracking-tight leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.8rem, 7.5vw, 6rem)" }}
          >
            {/* Line 1 — white */}
            <span className="block text-white">
              Precision Diagnostics
            </span>

            {/* Line 2 — cyan → blue gradient */}
            <span
              className="block text-transparent bg-clip-text"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BRAND_TEAL} 0%, ${BRAND_GOLD} 100%)`,
                filter: "drop-shadow(0 0 24px rgba(43, 200, 183, 0.45))",
              }}
            >
              at the Quantum Scale
            </span>
          </motion.h1>

          {/* ── Subtitle ────────────────────────────────────────────────────── */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="text-base md:text-lg text-neutral-300/80 mb-10 max-w-xl leading-relaxed"
          >
            Advancing next-generation sensor fabrication and AI for ultra-early
            disease detection.
          </motion.p>

          {/* ── CTA buttons ─────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            {/* Explore — frosted dark pill */}
            <Link
              href="/product"
              id="hero-cta-explore"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-[0.18em] text-white uppercase transition-all duration-300"
              style={{
                background: "rgba(43,200,183,0.12)",
                border: "1px solid rgba(43,200,183,0.42)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                boxShadow: "inset 0 1px 0 rgba(43,200,183,0.16), 0 0 18px rgba(43,200,183,0.15)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(43,200,183,0.22)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(43,200,183,0.7)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(43,200,183,0.12)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(43,200,183,0.42)";
              }}
            >
              Explore
            </Link>

            {/* Enter Nano World — frosted brand-gold pill */}
            <Link
              href="/rnd"
              id="hero-cta-enter-nano"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-[0.18em] text-white uppercase transition-all duration-300"
              style={{
                background: "rgba(212, 175, 55, 0.12)",
                border: "1px solid rgba(212, 175, 55, 0.42)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                boxShadow: "inset 0 1px 0 rgba(212,175,55,0.14), 0 0 20px rgba(212,175,55,0.15)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.2)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.72)";
                (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 1px 0 rgba(212,175,55,0.2), 0 0 32px rgba(212,175,55,0.24)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.12)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.42)";
                (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 1px 0 rgba(212,175,55,0.14), 0 0 20px rgba(212,175,55,0.15)";
              }}
            >
              Enter Nano World
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ──────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "rgba(212, 175, 55, 0.8)" }}>
          Discover
        </span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, rgba(43,200,183,0.9), rgba(212,175,55,0.2), transparent)" }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: BRAND_TEAL }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
