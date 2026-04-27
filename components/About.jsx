import { Code2, Target, UsersRound } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 dark:bg-navy">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="eyebrow">About StackSphere</span>
          <h2 className="section-title">A focused two-developer brand for custom web solutions.</h2>
          <p className="section-copy">
            StackSphere is a modern software development brand focused on building fast, scalable, and custom-coded digital solutions for businesses, startups, schools, and online stores.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
            We are two developers who care about quality, speed, clean code, and real business results. We build frontend, backend, and full-stack solutions with custom code instead of generic templates.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["Custom Code", "Purpose-built interfaces and app structures.", Code2],
            ["Two Developers", "Direct communication and focused execution.", UsersRound],
            ["Business Results", "Design choices tied to leads, clarity, and growth.", Target],
          ].map(([title, copy, Icon]) => (
            <article key={title} className="card p-6">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue dark:bg-cyan/10 dark:text-cyan">
                <Icon size={22} />
              </div>
              <h3 className="font-black text-slateText dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
