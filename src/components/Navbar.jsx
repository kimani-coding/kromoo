import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../content.js";
import logo from "../assets/kromoo-logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#07070b]/85 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between">
        <a href="#top" className="flex items-center select-none shrink-0" aria-label="kromoo solutions - Inicio">
          <img src={logo} alt="kromoo solutions" className="h-6 sm:h-7 w-auto object-contain" draggable="false" />
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="nav-link text-[12px] font-medium tracking-[0.18em] text-white/70 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#contacto" className="inline-flex items-center bg-[#4f7fff] hover:bg-[#3d6bf0] text-white text-[12px] font-semibold tracking-[0.18em] px-5 py-2.5 rounded-sm transition-colors">
            CONTACTO
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menú móvil */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96 mt-3" : "max-h-0"}`}>
        <div className="px-6 pb-6 flex flex-col gap-5 bg-[#07070b]/95 border-t border-white/5 pt-5">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium tracking-[0.18em] text-white/80">
              {l.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="bg-[#4f7fff] text-white text-center text-sm font-semibold tracking-[0.18em] px-5 py-3 rounded-sm">
            CONTACTO
          </a>
        </div>
      </div>
    </header>
  );
}
