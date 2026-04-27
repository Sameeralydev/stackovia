"use client";

import { motion } from "framer-motion";

const steps = [
  "Requirement Discussion",
  "UI/UX Planning",
  "Frontend Development",
  "Backend/API Integration when required",
  "Testing & Optimization",
  "Deployment & Support",
];

export default function Process() {
  return (
    <section id="process" className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell">
        <span className="eyebrow">Development Process</span>
        <h2 className="section-title">A simple process that keeps projects moving.</h2>
        <p className="section-copy">Every project starts with clear requirements and ends with a clean handoff, testing, and support plan.</p>
        <div className="relative mt-12 grid gap-5 lg:grid-cols-6">
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="card relative p-5">
              <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue to-cyan text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-base font-black text-slateText dark:text-white">{step}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Focused execution with clear communication and review points.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
