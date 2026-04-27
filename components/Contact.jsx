"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "../data/siteConfig";
import { openFloatingContact } from "./FloatingContact";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  projectType: "",
  budget: "",
  timeline: "",
  details: "",
  customCode: false,
};

const projectTypes = ["Business Website", "Dashboard", "ERP System", "School Management System", "E-commerce Web App", "Final Year Project", "Other"];
const budgets = ["Under RS 25,000", "RS 25,000 - RS 50,000", "RS 50,000 - RS 100,000", "RS 100,000+", "Not sure yet"];
const timelines = ["Urgent", "1 week", "2 to 4 weeks", "1 month+", "Not sure yet"];
const requiredFields = ["fullName", "email", "phone", "projectType", "budget", "timeline", "details"];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    requiredFields.forEach((key) => {
      if (!String(form[key]).trim()) nextErrors[key] = "This field is required.";
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setForm(initialForm);
    setSuccess("Thank you! Your project request has been received. StackSphere will contact you soon.");
    window.setTimeout(() => setSuccess(""), 5000);
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;

  return (
    <section id="contact" className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <span className="eyebrow">Business Inquiry</span>
          <h2 className="section-title">Let's discuss your project with clarity.</h2>
          <p className="section-copy">Share your goals, scope, budget, and timeline. We will help you shape a practical development path for your website or software product.</p>
          <div className="mt-8 grid gap-3">
            <button type="button" onClick={openFloatingContact} className="gradient-button justify-start"><MessageCircle className="mr-2 h-4 w-4" /> Open Project Inquiry Form</button>
            <a href={whatsappHref} className="ghost-button justify-start"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp</a>
            <a href={`mailto:${siteConfig.email}`} className="ghost-button justify-start"><Mail className="mr-2 h-4 w-4" /> {siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="ghost-button justify-start"><Phone className="mr-2 h-4 w-4" /> {siteConfig.phone}</a>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="card p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" name="fullName" value={form.fullName} onChange={update} error={errors.fullName} placeholder="Your full name" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="you@example.com" />
            <Field label="Phone Number" name="phone" value={form.phone} onChange={update} error={errors.phone} placeholder="+92 300 0000000" />
            <Field label="Company Name" name="companyName" value={form.companyName} onChange={update} error={errors.companyName} placeholder="Company or brand name" />
            <Select label="Project Type" name="projectType" value={form.projectType} onChange={update} error={errors.projectType} options={projectTypes} />
            <Select label="Budget Range" name="budget" value={form.budget} onChange={update} error={errors.budget} options={budgets} />
            <Select label="Timeline" name="timeline" value={form.timeline} onChange={update} error={errors.timeline} options={timelines} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="text-sm font-bold text-slateText dark:text-white" htmlFor="details">Project Details</label>
              <textarea id="details" name="details" value={form.details} onChange={update} rows={5} placeholder="Tell us about the pages, modules, users, integrations, or business goals." className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              {errors.details && <p className="mt-1 text-xs font-bold text-red-500">{errors.details}</p>}
            </div>
            <label className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <input type="checkbox" name="customCode" checked={form.customCode} onChange={update} className="mt-1 h-4 w-4 rounded border-slate-300 accent-cyan" />
              I am looking for a custom-coded solution.
            </label>
          </div>
          {success && <p className="mt-5 rounded-2xl border border-cyan/30 bg-cyan/10 px-4 py-3 text-sm font-bold text-cyan">{success}</p>}
          <button type="submit" className="gradient-button mt-6 w-full">Submit Project Request</button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, className = "", ...props }) {
  return (
    <div className={className}>
      <label className="text-sm font-bold text-slateText dark:text-white" htmlFor={props.name}>{label}</label>
      <input id={props.name} {...props} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
      {error && <p className="mt-1 text-xs font-bold text-red-500">{error}</p>}
    </div>
  );
}

function Select({ label, options, error, className = "", ...props }) {
  return (
    <div className={className}>
      <label className="text-sm font-bold text-slateText dark:text-white" htmlFor={props.name}>{label}</label>
      <select id={props.name} {...props} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slateText outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
        <option value="">Select option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {error && <p className="mt-1 text-xs font-bold text-red-500">{error}</p>}
    </div>
  );
}
