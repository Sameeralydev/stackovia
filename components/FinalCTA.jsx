"use client";

import { ArrowRight } from "lucide-react";
import { openFloatingContact } from "./FloatingContact";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue/20 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan/20 blur-3xl" />
      <div className="section-shell relative">
        <div className="max-w-4xl">
          <span className="mb-3 inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-bold text-cyan">Start With A Clear Plan</span>
          <h2 className="font-heading text-3xl font-black leading-[1.15] sm:text-4xl lg:text-5xl">Have an idea? Let's turn it into a working digital product.</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
            Whether you need a business website, ERP, dashboard, school system, or e-commerce app, Stackovia can help you plan, design, and build it with a clean development approach.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={openFloatingContact} className="gradient-button">Start Your Project <ArrowRight className="ml-2 h-4 w-4" /></button>
            <a href="#projects" className="ghost-button border-white/15 bg-white/5 text-white hover:text-cyan">View Demo Projects</a>
          </div>
        </div>
      </div>
    </section>
  );
}
