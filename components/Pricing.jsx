"use client";

import { Check } from "lucide-react";
import { openFloatingContact } from "./FloatingContact";

const packages = [
  { name: "Basic Website", note: "Starting from a practical scope", features: ["3 to 5 pages", "Responsive design", "Contact form UI", "WhatsApp button", "Basic SEO"] },
  { name: "Business Pro", note: "For growing service brands", featured: true, features: ["5 to 10 pages", "Animations", "Portfolio/services", "Lead generation sections", "SEO structure", "Performance optimization"] },
  { name: "Custom Web App", note: "Custom Quote", features: ["Dashboard/ERP/e-commerce/school system", "Admin panel UI", "API integration ready", "Custom modules", "Scalable structure"] },
];

export default function Pricing() {
  return (
    <section className="bg-white py-20 dark:bg-navy">
      <div className="section-shell">
        <span className="eyebrow">Pricing & Packages</span>
        <h2 className="section-title">Flexible packages for Pakistani startups and businesses.</h2>
        <p className="section-copy">We discuss scope first, then recommend the right package so your budget goes into useful work.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((item) => (
            <article key={item.name} className={`card relative p-7 ${item.featured ? "border-cyan shadow-glow" : ""}`}>
              {item.featured && <span className="absolute right-6 top-6 rounded-full bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">Popular</span>}
              <h3 className="font-heading text-2xl font-black leading-[1.15] text-slateText dark:text-white">{item.name}</h3>
              <p className="mt-2 text-sm font-bold text-blue dark:text-cyan">{item.note}</p>
              <ul className="mt-7 space-y-4">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" /> {feature}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={openFloatingContact} className={item.featured ? "gradient-button mt-8 w-full" : "ghost-button mt-8 w-full"}>Discuss Project</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
