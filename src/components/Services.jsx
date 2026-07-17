import { services } from "../content.js";
import { useReveal } from "../hooks/useReveal.js";

function ServiceCard({ s, index }) {
  const ref = useReveal();
  const Icon = s.icon;
  return (
    <div
      ref={ref}
      className="reveal group relative p-8 border border-white/5 hover:border-white/15 bg-white/[0.015] hover:bg-white/[0.04] transition-all duration-500 rounded-sm"
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <div className="flex items-start justify-between mb-7">
        <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-white/5 group-hover:bg-[#4f7fff]/15 transition-colors duration-500">
          <Icon size={22} className="text-white/80 group-hover:text-[#4f7fff] transition-colors duration-500" strokeWidth={1.5} />
        </div>
        <span className="font-display text-white/10 text-3xl group-hover:text-white/20 transition-colors">{s.tag}</span>
      </div>
      <h3 className="text-white font-archivo font-semibold text-lg mb-3">{s.title}</h3>
      <p className="text-white/45 text-sm leading-relaxed group-hover:text-white/60 transition-colors">{s.desc}</p>
      <div className="mt-6 h-px w-0 group-hover:w-full bg-[#4f7fff]/50 transition-all duration-500" />
    </div>
  );
}

export default function Services() {
  const headRef = useReveal();
  return (
    <section id="servicios" className="relative z-10 py-28 lg:py-36 bg-[#07070b]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div ref={headRef} className="reveal text-center mb-20">
          <p className="text-[12px] tracking-[0.34em] text-[#4f7fff] mb-5 font-medium">QUÉ HACEMOS</p>
          <h2 className="font-display text-white text-4xl md:text-6xl uppercase">Nuestros Servicios</h2>
          <p className="text-white/45 mt-6 max-w-2xl mx-auto">
            Convertimos ideas, marcas y necesidades empresariales en soluciones creativas, tecnológicas y comunicativas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
