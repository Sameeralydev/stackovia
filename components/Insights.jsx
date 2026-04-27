"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { insights } from "../data/insights";
import { openFloatingContact } from "./FloatingContact";

export default function Insights() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    if (selected) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="bg-white py-20 dark:bg-navy">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">Featured Insights</span>
            <h2 className="section-title">Insights for Growing Businesses</h2>
            <p className="section-copy">Short, practical reads for owners and teams planning their next website, dashboard, ERP, or commerce platform.</p>
          </div>
          <button type="button" onClick={openFloatingContact} className="ghost-button">Discuss Your Idea</button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.map((insight, index) => (
            <motion.article key={insight.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="card group p-6 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-glow">
              <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-black text-blue dark:bg-cyan/10 dark:text-cyan">{insight.tag}</span>
              <h3 className="mt-5 text-xl font-black leading-snug text-slateText dark:text-white">{insight.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{insight.excerpt}</p>
              <button type="button" onClick={() => setSelected(insight)} className="mt-6 inline-flex items-center text-sm font-black text-blue transition hover:text-cyan dark:text-cyan">
                Read Insight <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              onMouseDown={(event) => event.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">{selected.tag}</span>
                  <h3 className="mt-4 text-2xl font-black leading-tight text-slateText dark:text-white">{selected.title}</h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close insight" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700 dark:text-slate-200">
                  <X size={18} />
                </button>
              </div>
              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">{selected.body}</p>
              <button type="button" onClick={() => { setSelected(null); openFloatingContact(); }} className="gradient-button mt-7">Talk About This</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
