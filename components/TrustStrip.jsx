"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { trustBadges } from "../data/siteConfig";

export default function TrustStrip() {
  return (
    <section className="relative z-20 -mt-12 bg-transparent pb-14 sm:-mt-16 sm:pb-16">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#060b18]/92 shadow-[0_30px_80px_rgba(2,8,23,0.45)] backdrop-blur-xl">
          <div className="bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.18),transparent_32%),radial-gradient(circle_at_top_right,rgba(37,99,235,0.18),transparent_28%)] px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <span className="mb-4 inline-flex rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-cyan">
                  Trust Signals
                </span>
                <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                  Built for Businesses That Need Speed, Quality & Scale
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-slate-300">
                Practical delivery standards for growing companies that need reliable digital foundations, clean execution, and long-term usability.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-cyan/35 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan/25 bg-cyan/10 text-cyan transition group-hover:bg-cyan/15">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span>{badge}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
