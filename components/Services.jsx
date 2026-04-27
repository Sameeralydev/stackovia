"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell">
        <div className="max-w-4xl">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title">Transform Your Business With Custom Digital Solutions</h2>
          <p className="section-copy">
            From business websites to ERP interfaces, StackSphere builds practical web systems that help companies present better, operate faster, and grow with confidence.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group card relative overflow-hidden p-7 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-glow"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue to-cyan opacity-0 transition group-hover:opacity-100" />
                <div className="mb-8 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 p-3 text-blue transition group-hover:bg-gradient-to-r group-hover:from-blue group-hover:to-cyan group-hover:text-white dark:bg-cyan/10 dark:text-cyan">
                    <Icon size={24} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Service</span>
                </div>
                <h3 className="text-xl font-black text-slateText dark:text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
                <a href="#contact" className="mt-6 inline-flex items-center text-sm font-black text-blue transition hover:text-cyan dark:text-cyan">
                  Explore service <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
