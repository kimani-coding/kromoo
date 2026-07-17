import { useState } from "react";
import { ArrowUpRight, Mail, Globe, Check, Loader2, AlertCircle } from "lucide-react";
import { contact } from "../content.js";
import { useReveal } from "../hooks/useReveal.js";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Escribe tu nombre";
    if (!EMAIL_RE.test(form.email)) er.email = "Escribe un email válido";
    if (!form.message.trim()) er.message = "Cuéntanos algo sobre tu proyecto";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;

    // Honeypot anti-spam: si el campo oculto tiene valor, es un bot
    if (e.target.botcheck?.value) return;

    // Sin clave configurada: abrimos el correo del visitante como respaldo
    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        `Nuevo contacto web — ${form.name}`
      )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nuevo contacto web — ${form.name}`,
          from_name: "Web Kromoo Solutions",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputCls = (field) =>
    `w-full bg-transparent border ${
      errors[field] ? "border-red-400/60" : "border-white/15"
    } focus:border-[#4f7fff] text-white px-4 py-3.5 rounded-sm outline-none transition-colors placeholder:text-white/25`;

  return (
    <section id="contacto" className="relative z-10 py-28 lg:py-36 bg-[#090910] border-t border-white/5">
      <div ref={ref} className="reveal max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-[12px] tracking-[0.34em] text-[#4f7fff] mb-5 font-medium">{contact.kicker}</p>
          <h2 className="font-display text-white text-4xl md:text-6xl uppercase">{contact.heading}</h2>
          <p className="text-white/55 mt-7 text-lg max-w-md leading-relaxed">{contact.subtitle}</p>
          <div className="mt-10 space-y-4">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
              <Mail size={18} className="text-[#4f7fff]" />
              <span className="text-sm tracking-wide">{contact.email}</span>
            </a>
            <div className="flex items-center gap-3 text-white/70">
              <Globe size={18} className="text-[#4f7fff]" />
              <span className="text-sm tracking-wide">{contact.location}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Honeypot oculto (anti-spam) */}
          <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="ct-name" className="block text-[11px] tracking-[0.2em] text-white/40 mb-2">NOMBRE</label>
              <input id="ct-name" name="name" value={form.name} onChange={handleChange} placeholder="Tu nombre" autoComplete="name" className={inputCls("name")} />
              {errors.name && <p className="text-red-400/80 text-xs mt-1.5">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="ct-email" className="block text-[11px] tracking-[0.2em] text-white/40 mb-2">EMAIL</label>
              <input id="ct-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" autoComplete="email" className={inputCls("email")} />
              {errors.email && <p className="text-red-400/80 text-xs mt-1.5">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="ct-message" className="block text-[11px] tracking-[0.2em] text-white/40 mb-2">CUÉNTANOS</label>
            <textarea id="ct-message" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tu idea, necesidad o reto..." className={`${inputCls("message")} resize-none`} />
            {errors.message && <p className="text-red-400/80 text-xs mt-1.5">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className={`group inline-flex items-center gap-2 text-white text-[12px] font-semibold tracking-[0.18em] px-8 py-4 rounded-sm transition-colors ${
              status === "sent"
                ? "bg-emerald-500"
                : status === "error"
                ? "bg-red-500/80"
                : "bg-[#4f7fff] hover:bg-[#3d6bf0]"
            }`}
          >
            {status === "sending" && (<><Loader2 size={16} className="animate-spin" /> ENVIANDO...</>)}
            {status === "sent" && (<>MENSAJE ENVIADO <Check size={16} /></>)}
            {status === "error" && (<><AlertCircle size={16} /> ERROR — INTÉNTALO DE NUEVO</>)}
            {status === "idle" && (
              <>ENVIAR MENSAJE <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>
            )}
          </button>

          {/* Microcopy de confianza (texto en content.js → contact.note) */}
          {contact.note && (
            <p className="text-white/35 text-xs tracking-wide">{contact.note}</p>
          )}
        </form>
      </div>
    </section>
  );
}
