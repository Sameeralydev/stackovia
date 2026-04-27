"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { openFloatingContact } from "./FloatingContact";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    if (project) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            onMouseDown={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">{project.category}</span>
                <h3 className="mt-3 text-3xl font-black text-slateText dark:text-white">{project.title}</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Close modal" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700 dark:text-slate-200">
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Problem", project.problem],
                ["Solution", project.solution],
                ["Business Benefit", project.benefit],
                ["Timeline", project.timeline],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <p className="text-sm font-black text-blue dark:text-cyan">{label}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <h4 className="font-black text-slateText dark:text-white">Main features</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.features.map((feature) => <li key={feature}>- {feature}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-black text-slateText dark:text-white">Technologies</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => <span key={tech} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-bold dark:border-slate-700">{tech}</span>)}
                </div>
              </div>
            </div>
            <button type="button" onClick={() => { onClose(); openFloatingContact(); }} className="gradient-button mt-7">I want similar website</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
