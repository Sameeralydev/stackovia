"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Custom coded solutions",
  "Fast and responsive websites",
  "Clean UI/UX",
  "Scalable architecture",
  "Client-focused approach",
  "Affordable startup-friendly packages",
  "Support after delivery",
  "SEO-friendly structure",
];

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-navy py-20 text-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="mb-3 inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-bold text-cyan">Why Choose Stackovia</span>
          <h2 className="font-heading text-3xl font-black leading-[1.15] sm:text-4xl lg:text-5xl">A development partner focused on clarity, speed, and long-term value.</h2>
          <p className="mt-5 text-base leading-8 text-slate-300">We keep projects practical: sharp UI, clean structure, editable content, and a delivery approach that supports real business outcomes instead of bloated features.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <motion.div key={reason} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur hover:border-cyan/50">
              <CheckCircle2 className="mb-3 h-5 w-5 text-cyan" />
              <p className="font-bold">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
