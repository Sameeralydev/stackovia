"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, Mail, MessageCircle, Phone, Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "../data/siteConfig";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  companyUrl: "",
  region: "",
  services: [],
  budget: "",
  timeline: "",
  details: "",
  jobIntent: "No, I want to discuss a project",
};

const regions = ["Pakistan", "Middle East", "North America", "Europe", "Asia", "Australia & New Zealand", "Rest of World"];
const services = ["Business Website", "Custom Software Development", "Web Development", "ERP System", "Admin Dashboard", "School Management System", "E-commerce Web App", "API Integration", "Final Year Project", "Other IT Services"];
const budgets = ["Under RS 25,000", "RS 25,000 - RS 50,000", "RS 50,000 - RS 100,000", "RS 100,000+", "Not sure yet"];
const timelines = ["Urgent", "1 week", "2 to 4 weeks", "1 month+", "Not sure yet"];

export function openFloatingContact() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-floating-contact"));
  }
}

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const openPanel = () => setOpen(true);
    window.addEventListener("open-floating-contact", openPanel);
    return () => window.removeEventListener("open-floating-contact", openPanel);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const toggleService = (service) => {
    setForm((current) => {
      const exists = current.services.includes(service);
      return { ...current, services: exists ? current.services.filter((item) => item !== service) : [...current.services, service] };
    });
    setErrors((current) => ({ ...current, services: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    ["fullName", "email", "phone", "companyName", "details", "jobIntent"].forEach((key) => {
      if (!String(form[key]).trim()) nextErrors[key] = "This field is required.";
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.services.length) nextErrors.services = "Select at least one service.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setForm(initialForm);
    setSuccess("Thank you! Your request has been received. Stackovia will contact you soon.");
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open project inquiry form"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        className="fixed right-0 top-[58%] z-[70] origin-bottom-right -translate-y-1/2 rounded-l-2xl bg-gradient-to-b from-blue to-cyan px-3 py-4 text-sm font-black text-white shadow-glow focus:outline-none focus:ring-4 focus:ring-cyan/30 sm:top-1/2 sm:px-4 sm:py-5"
      >
        <span className="block [writing-mode:vertical-rl] rotate-180 tracking-wide">Let’s Talk Business</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex justify-end bg-navy/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Project inquiry form"
          >
            <motion.aside
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              onMouseDown={(event) => event.stopPropagation()}
              className="h-screen w-full overflow-y-auto overscroll-contain border-l border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:max-w-[720px] sm:p-8"
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <span className="mb-3 inline-flex items-center rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">
                    <BriefcaseBusiness className="mr-2 h-4 w-4" /> Business Inquiry
                  </span>
                  <h2 className="font-heading bg-gradient-to-r from-blue to-cyan bg-clip-text text-4xl font-black leading-[1.15] text-transparent sm:text-5xl">Get In Touch</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Tell us what you want to build. Stackovia will contact you soon.</p>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close inquiry form" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 focus:outline-none focus:ring-4 focus:ring-cyan/20 dark:border-slate-700 dark:text-slate-100">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={submit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name*" name="fullName" value={form.fullName} onChange={update} error={errors.fullName} placeholder="Your full name" />
                  <Field label="Email*" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="you@example.com" />
                  <Field label="Phone Number*" name="phone" value={form.phone} onChange={update} error={errors.phone} placeholder="03245676233" />
                  <Field label="Company Name*" name="companyName" value={form.companyName} onChange={update} error={errors.companyName} placeholder="Company or brand name" />
                  <Field label="Company URL" name="companyUrl" value={form.companyUrl} onChange={update} error={errors.companyUrl} placeholder="https://example.com" />
                  <Select label="Country / Region" name="region" value={form.region} onChange={update} options={regions} />
                  <Select label="Budget Range" name="budget" value={form.budget} onChange={update} options={budgets} />
                  <Select label="Timeline" name="timeline" value={form.timeline} onChange={update} options={timelines} />
                </div>

                <div className="mt-5">
                  <p className="text-sm font-bold text-slateText dark:text-white">Services you are looking for*</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {services.map((service) => (
                      <label key={service} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <input type="checkbox" checked={form.services.includes(service)} onChange={() => toggleService(service)} className="h-4 w-4 rounded border-slate-300 accent-cyan" />
                        {service}
                      </label>
                    ))}
                  </div>
                  {errors.services && <p className="mt-1 text-xs font-bold text-red-500">{errors.services}</p>}
                </div>

                <div className="mt-5">
                  <label className="text-sm font-bold text-slateText dark:text-white" htmlFor="floating-details">Project Details*</label>
                  <textarea id="floating-details" name="details" value={form.details} onChange={update} rows={5} placeholder="Tell us about your goals, modules, users, timeline, or integrations." className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                  {errors.details && <p className="mt-1 text-xs font-bold text-red-500">{errors.details}</p>}
                </div>

                <Select label="I am looking for a job at Stackovia*" name="jobIntent" value={form.jobIntent} onChange={update} error={errors.jobIntent} options={["No, I want to discuss a project", "Yes, I am looking for a job"]} className="mt-5" />

                {success && <p className="mt-5 rounded-2xl border border-cyan/30 bg-cyan/10 px-4 py-3 text-sm font-bold text-cyan">{success}</p>}

                <button type="submit" className="gradient-button mt-6 w-full">
                  <Send className="mr-2 h-4 w-4" /> Submit
                </button>
              </form>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <p className="text-sm font-black text-slateText dark:text-white">Prefer WhatsApp? Message us directly</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <a href={whatsappHref} className="ghost-button px-4 py-2.5"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp</a>
                  <a href={`mailto:${siteConfig.email}`} className="ghost-button px-4 py-2.5"><Mail className="mr-2 h-4 w-4" /> Email</a>
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="ghost-button px-4 py-2.5"><Phone className="mr-2 h-4 w-4" /> Call</a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Field({ label, error, className = "", ...props }) {
  const id = `floating-${props.name}`;
  return (
    <div className={className}>
      <label className="text-sm font-bold text-slateText dark:text-white" htmlFor={id}>{label}</label>
      <input id={id} {...props} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
      {error && <p className="mt-1 text-xs font-bold text-red-500">{error}</p>}
    </div>
  );
}

function Select({ label, options, error, className = "", ...props }) {
  const id = `floating-${props.name}`;
  return (
    <div className={className}>
      <label className="text-sm font-bold text-slateText dark:text-white" htmlFor={id}>{label}</label>
      <select id={id} {...props} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
        <option value="">Select option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {error && <p className="mt-1 text-xs font-bold text-red-500">{error}</p>}
    </div>
  );
}
