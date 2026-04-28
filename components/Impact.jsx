"use client";

import { motion } from "framer-motion";
import { impactStats } from "../data/siteConfig";

export default function Impact() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan/15 blur-3xl" />
      <div className="section-shell relative">
        <div className="max-w-3xl">
          <span className="mb-3 inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-bold text-cyan">Impact</span>
          <h2 className="font-heading text-3xl font-black leading-[1.15] sm:text-4xl lg:text-5xl">Realistic capability, clear execution, and startup-level momentum.</h2>
          <p className="mt-5 text-base leading-8 text-slate-300">We keep the numbers honest while showing the capabilities clients can expect from a focused two-developer software brand.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {impactStats.map((stat, index) => (
            <motion.div key={`${stat.value}-${stat.label}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <p className="text-3xl font-black text-white">{stat.value}</p>
              <p className="mt-2 text-sm font-bold text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
