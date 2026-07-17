import { footer, navLinks } from "../content.js";
import logo from "../assets/kromoo-logo.png";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#07070b] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr] gap-12 pb-16">
          <div>
            <img src={logo} alt="kromoo solutions" className="h-7 w-auto object-contain mb-5" draggable="false" />
            <p className="text-white/45 text-sm leading-relaxed max-w-sm">{footer.blurb}</p>
            {/* Solo se muestran las redes con URL configurada en content.js */}
            {footer.socials.some((s) => s.url) && (
              <div className="flex gap-3 mt-7">
                {footer.socials
                  .filter((s) => s.url)
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] tracking-[0.14em] text-white/50 hover:text-white border border-white/10 hover:border-[#4f7fff]/50 px-3.5 py-2 rounded-full transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
              </div>
            )}
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm tracking-wide mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="nav-link text-white/45 hover:text-white text-sm transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-white/35 text-xs tracking-wide">
            © {new Date().getFullYear()} kromoo solutions. Todos los derechos reservados.
          </p>
          <div className="flex gap-7">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-white/35 hover:text-white text-[11px] tracking-[0.16em] transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
