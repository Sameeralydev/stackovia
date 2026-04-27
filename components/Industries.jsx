"use client";

import { motion } from "framer-motion";
import { industries } from "../data/industries";

export default function Industries() {
  return (
    <section id="industries" className="bg-white py-20 dark:bg-navy">
      <div className="section-shell">
        <span className="eyebrow">Industries</span>
        <h2 className="section-title">Industries We Help</h2>
        <p className="section-copy">
          StackSphere designs software interfaces around the way each business actually works, from sales and operations to school administration and online stores.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.article
                key={industry.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="card group p-6 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-glow"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue transition group-hover:bg-gradient-to-r group-hover:from-blue group-hover:to-cyan group-hover:text-white dark:bg-cyan/10 dark:text-cyan">
                  <Icon size={21} />
                </div>
                <h3 className="font-black text-slateText dark:text-white">{industry.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{industry.benefit}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
