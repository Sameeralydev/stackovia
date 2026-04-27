const testimonials = [
  { quote: "StackSphere understood what we needed for a clean business website and kept the structure simple for customers to navigate.", name: "Usman R.", role: "Small business owner" },
  { quote: "The school dashboard concept was clear, organized, and easy for our admin staff to review. The communication felt professional.", name: "Ayesha K.", role: "School admin" },
  { quote: "We needed an e-commerce interface that looked trustworthy without becoming complicated. The result matched our early-stage needs.", name: "Hamza M.", role: "E-commerce startup founder" },
];

export default function Testimonials() {
  return (
    <section className="bg-offwhite py-20 dark:bg-slate-950">
      <div className="section-shell">
        <span className="eyebrow">Testimonials</span>
        <h2 className="section-title">Professional feedback from realistic client scenarios.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="card p-6">
              <p className="text-lg font-black text-cyan">"</p>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.quote}</p>
              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <p className="font-black text-slateText dark:text-white">{item.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
