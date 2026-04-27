import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";

const socialIcons = {
  LinkedIn: Linkedin,
  Instagram,
  Facebook,
  GitHub: Github,
};

const whatWeDo = ["Web Development", "ERP Systems", "Dashboards", "School Systems", "E-commerce"];
const footerIndustries = ["Startups", "Education", "Retail", "Healthcare", "Local Businesses"];
const company = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

export default function Footer() {
  const socials = [
    ["LinkedIn", siteConfig.socials.linkedin],
    ["Instagram", siteConfig.socials.instagram],
    ["Facebook", siteConfig.socials.facebook],
    ["GitHub", siteConfig.socials.github],
  ];

  return (
    <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-navy">
      <div className="section-shell grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.75fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src={siteConfig.logo} alt="StackSphere Logo" width={48} height={48} className="h-12 w-12 object-contain" />
            <span className="text-xl font-black text-slateText dark:text-white">StackSphere</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-300">
            A modern software development brand building custom websites, dashboards, ERP systems, school platforms, e-commerce apps, and full-stack digital solutions.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(([label, href]) => {
              const Icon = socialIcons[label];
              return (
                <a key={label} href={href} aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-cyan hover:text-blue dark:border-slate-700 dark:text-slate-300 dark:hover:text-cyan">
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
        <FooterList title="What We Do" items={whatWeDo.map((item) => [item, "#services"])} />
        <FooterList title="Industries" items={footerIndustries.map((item) => [item, "#industries"])} />
        <FooterList title="Company" items={company} />
        <div>
          <h3 className="font-black text-slateText dark:text-white">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p>{siteConfig.email}</p>
            <p>{siteConfig.phone}</p>
            <p>WhatsApp: {siteConfig.whatsapp}</p>
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © 2026 StackSphere. All rights reserved.
      </div>
    </footer>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <h3 className="font-black text-slateText dark:text-white">{title}</h3>
      <div className="mt-4 grid gap-3">
        {items.map(([label, href]) => <a key={label} href={href} className="text-sm text-slate-600 transition hover:text-blue dark:text-slate-300 dark:hover:text-cyan">{label}</a>)}
      </div>
    </div>
  );
}
