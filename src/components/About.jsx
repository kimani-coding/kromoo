import { about } from "../content.js";
import { useReveal } from "../hooks/useReveal.js";

export default function About() {
  const left = useReveal();
  const right = useReveal();
  return (
    <section id="nosotros" className="relative z-10 py-28 lg:py-36 bg-[#090910] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
        <div ref={left} className="reveal lg:sticky lg:top-32">
          <p className="text-[12px] tracking-[0.34em] text-[#4f7fff] mb-6 font-medium">{about.kicker}</p>
          <h2 className="font-display text-white text-4xl md:text-5xl lg:text-[3.4rem] uppercase">{about.heading}</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
            {about.stats.map((st) => (
              <div key={st.label} className="border-l border-[#4f7fff]/40 pl-4">
                <div className="font-display text-white text-4xl">{st.value}</div>
                <div className="text-white/45 text-xs tracking-wide mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div ref={right} className="reveal space-y-6" style={{ transitionDelay: "120ms" }}>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-white/55 text-base md:text-lg leading-relaxed">{p}</p>
          ))}
          <div className="pt-4 flex flex-wrap gap-3">
            {["Visión global", "IA & Robótica", "Diseño con propósito", "Evolución a tu medida"].map((t) => (
              <span key={t} className="text-[11px] tracking-[0.14em] text-white/60 border border-white/10 px-4 py-2 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
