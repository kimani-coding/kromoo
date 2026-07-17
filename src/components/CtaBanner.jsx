import { ArrowRight } from "lucide-react";
import { ctaBanner } from "../content.js";
import { useReveal } from "../hooks/useReveal.js";

// Banda de llamada a la acción entre Proceso y Contacto.
// Textos en src/content.js → ctaBanner
export default function CtaBanner() {
  const ref = useReveal();
  return (
    <section className="relative z-10 bg-[#090910] border-t border-white/5">
      <div ref={ref} className="reveal max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div>
          <h2 className="font-display text-white text-3xl md:text-5xl uppercase max-w-[22ch]">
            {ctaBanner.heading}
          </h2>
          <p className="text-white/50 mt-4 text-base md:text-lg max-w-xl leading-relaxed">
            {ctaBanner.sub}
          </p>
        </div>
        <a
          href="#contacto"
          className="group shrink-0 inline-flex items-center gap-2 bg-[#4f7fff] hover:bg-[#3d6bf0] text-white text-[12px] font-semibold tracking-[0.18em] px-8 py-4 rounded-sm transition-colors self-start lg:self-auto"
        >
          {ctaBanner.cta}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
