import { process } from "../content.js";
import { useReveal } from "../hooks/useReveal.js";

function Step({ step, index }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal group relative pt-10 border-t border-white/10 hover:border-[#4f7fff]/50 transition-colors duration-500"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <span className="font-display text-[#4f7fff]/70 text-2xl">{step.n}</span>
      <h3 className="text-white font-archivo font-semibold text-xl mt-4 mb-3">{step.title}</h3>
      <p className="text-white/45 text-sm leading-relaxed group-hover:text-white/60 transition-colors">{step.desc}</p>
    </div>
  );
}

export default function Process() {
  const head = useReveal();
  return (
    <section id="proceso" className="relative z-10 py-28 lg:py-36 bg-[#07070b]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div ref={head} className="reveal max-w-2xl mb-16">
          <p className="text-[12px] tracking-[0.34em] text-[#4f7fff] mb-5 font-medium">{process.kicker}</p>
          <h2 className="font-display text-white text-4xl md:text-6xl uppercase">{process.heading}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.steps.map((step, i) => (
            <Step key={step.n} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
