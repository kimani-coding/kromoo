import { lazy, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { hero, marqueeWords } from "../content.js";

// El fondo 3D (three.js, ~900 KB) se carga en diferido para que el texto
// del hero aparezca al instante — mejora LCP y la nota de Core Web Vitals.
const Background3D = lazy(() => import("./Background3D.jsx"));

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Fondo 3D animado (carga diferida) */}
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      {/* Viñeta sutil para mantener el texto legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07070b] via-[#07070b]/40 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-transparent to-[#07070b]/60 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 pt-28">
        <p className="text-[11px] md:text-[12px] tracking-[0.34em] text-white/45 mb-7 font-medium">
          {hero.eyebrow}
        </p>

        <h1 className="font-display text-white text-[2.6rem] sm:text-[4.2rem] lg:text-[6rem] uppercase max-w-[15ch]">
          {hero.titleLines.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h1>

        <p className="mt-8 text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
          {hero.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {/* CTA principal: lleno, color de marca, lleva a contacto */}
          <a href="#contacto" className="group inline-flex items-center gap-2 bg-[#4f7fff] hover:bg-[#3d6bf0] text-white text-[12px] font-semibold tracking-[0.18em] px-7 py-4 rounded-sm transition-colors">
            {hero.primaryCta}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          {/* CTA secundario: contorno, lleva a servicios */}
          <a href="#servicios" className="inline-flex items-center border border-white/25 hover:border-white text-white text-[12px] font-semibold tracking-[0.18em] px-7 py-4 rounded-sm transition-colors">
            {hero.secondaryCta}
          </a>
        </div>

        {/* Microcopy de confianza */}
        <p className="mt-5 text-[12px] tracking-wide text-white/35">
          Respuesta en menos de 24 h · Primera consulta sin compromiso
        </p>
      </div>

      {/* Cinta marquee */}
      <div className="relative z-10 mt-20 border-y border-white/5 py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="font-display !leading-normal !pt-0 text-white/15 text-2xl md:text-3xl uppercase mx-8 flex items-center gap-8">
              {w}
              <span className="text-[#4f7fff]/40 text-lg">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
