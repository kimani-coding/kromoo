import { useEffect, useRef, useState } from "react";

const VARIANTS = ["A", "B", "C"];
const INTERVAL_MS = 3000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Rota las ilustraciones A/B/C de un servicio. Se pausa fuera de pantalla,
// con hover/foco, con la pestaña oculta y con prefers-reduced-motion.
export default function ServiceCarousel({ img, title, tag }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState([false, false, false]);
  const [inView, setInView] = useState(false);
  const [requested, setRequested] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        setInView(visible);
        if (visible) setRequested(true);
      },
      { threshold: [0, 0.1], rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = (e) => e.matches && setUserPaused(true);
    document.addEventListener("visibilitychange", onVis);
    mq.addEventListener("change", onMotion);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMotion);
    };
  }, []);

  const playing = ready.every(Boolean) && inView && pageVisible && !hovered && !focused && !userPaused;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % VARIANTS.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [playing, active]);

  const markReady = (i) =>
    setReady((r) => (r[i] ? r : r.map((v, j) => (j === i ? true : v))));

  return (
    <div
      ref={ref}
      className="service-carousel"
      role="group"
      aria-roledescription="carrusel"
      aria-label={`Ilustraciones de ${title}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <div className="service-carousel__stage" aria-live="off">
        {VARIANTS.map((v, i) => (
          <div
            key={v}
            className="service-carousel__slide"
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${VARIANTS.length}`}
            aria-hidden={active !== i}
            data-active={active === i}
          >
            {requested && (
              <img
                src={`/services/${img}-${v}.webp`}
                alt={`Dani y Álex: ${title}, propuesta ${v}`}
                width="720"
                height="240"
                decoding="async"
                draggable="false"
                onLoad={() => markReady(i)}
                onError={() => markReady(i)}
              />
            )}
          </div>
        ))}
      </div>

      <div className="service-carousel__toolbar">
        <span className="service-carousel__number" aria-hidden="true">{tag}</span>
        <div className="service-carousel__dots" role="group" aria-label="Elegir imagen">
          {VARIANTS.map((v, i) => (
            <button
              key={v}
              type="button"
              className="service-carousel__dot"
              aria-label={`Ver imagen ${i + 1} de ${VARIANTS.length}: ${title}`}
              aria-current={active === i ? "true" : undefined}
              disabled={!ready[i]}
              onClick={() => setActive(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="service-carousel__pause"
          aria-label={`${userPaused ? "Reanudar" : "Pausar"} cambio automático de ${title}`}
          title={userPaused ? "Reanudar" : "Pausar"}
          aria-pressed={userPaused}
          onClick={() => setUserPaused((p) => !p)}
        >
          <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
            {userPaused ? (
              <path d="M6 3.75 14 9l-8 5.25Z" fill="currentColor" />
            ) : (
              <>
                <rect x="5" y="4" width="3" height="10" rx="0.7" fill="currentColor" />
                <rect x="10" y="4" width="3" height="10" rx="0.7" fill="currentColor" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
