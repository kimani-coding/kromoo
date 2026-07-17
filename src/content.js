// ============================================================
//  CONTENIDO DE LA WEB — edita aquí todos los textos del sitio
// ============================================================
import {
  TrendingUp, Gem, PenTool, Code2, Cpu, Sparkles,
  Bot, Megaphone, Compass, Layers, ShoppingBag,
} from "lucide-react";

export const brand = {
  name: "KROMOO",
  full: "kromoo solutions",
  tagline: "Estudio Creativo Tecnológico",
};

export const navLinks = [
  { label: "SERVICIOS", href: "#servicios" },
  { label: "NOSOTROS", href: "#nosotros" },
  { label: "PROCESO", href: "#proceso" },
];

export const hero = {
  eyebrow: "MARKETING · TECNOLOGÍA · CREATIVIDAD",
  titleLines: ["DAMOS FORMA", "A TU SIGUIENTE", "NIVEL DIGITAL"],
  subtitle:
    "Marketing, soluciones tecnológicas, creatividad y artes gráficas. Tecnología con visión, creatividad con propósito, evolución a tu medida.",
  primaryCta: "EMPEZAR AHORA",
  secondaryCta: "VER SERVICIOS",
};

export const marqueeWords = [
  "MARKETING",
  "BRANDING",
  "DESARROLLO WEB",
  "INTELIGENCIA ARTIFICIAL",
  "ROBÓTICA",
  "DISEÑO GRÁFICO",
  "E-COMMERCE",
  "INNOVACIÓN",
];

export const about = {
  kicker: "SOBRE NOSOTROS",
  heading: "TECNOLOGÍA CON VISIÓN. CREATIVIDAD CON PROPÓSITO.",
  paragraphs: [
    "Kromoo Solutions nace de la unión entre experiencia, visión tecnológica y capacidad creativa. Nuestro equipo combina generaciones que han visto crecer la informática desde sus primeras etapas con nuevas generaciones que han evolucionado junto a la tecnología actual, incorporándola de forma natural a su manera de pensar, crear y resolver problemas.",
    "Entendemos la tecnología desde sus raíces y la aplicamos con criterio a las necesidades reales de cada proyecto. Nos apoyamos en herramientas de última generación, inteligencia artificial, robótica, comunicación visual y estrategia de marketing para transformar ideas en soluciones útiles, escalables y bien diseñadas.",
    "Trabajamos con una visión global, con capacidad para comunicarnos, operar y colaborar con comercios, servicios y proyectos en cualquier parte del mundo. Hacemos que tus ideas tomen forma y se conviertan en pasos firmes hacia el siguiente nivel.",
  ],
  stats: [
    { value: "11+", label: "Áreas de servicio" },
    { value: "AI", label: "& Robótica aplicada" },
    { value: "∞", label: "Operación global" },
    { value: "2", label: "Generaciones unidas" },
  ],
};

export const services = [
  { icon: TrendingUp, title: "Estrategia y Marketing", desc: "Definimos el camino para que cada marca comunique mejor, conecte con su público y crezca con coherencia.", tag: "01" },
  { icon: Gem, title: "Branding", desc: "Creamos identidades de marca con personalidad, claridad y proyección, desde el naming hasta el estilo visual.", tag: "02" },
  { icon: PenTool, title: "Diseño Gráfico", desc: "Piezas visuales que comunican, posicionan y refuerzan el valor de cada proyecto, en digital e impreso.", tag: "03" },
  { icon: Code2, title: "Desarrollo Web", desc: "Webs, landing pages y espacios digitales pensados para comunicar, generar confianza y facilitar la acción.", tag: "04" },
  { icon: Cpu, title: "Soluciones Tecnológicas", desc: "Herramientas digitales a medida para mejorar procesos, organización y productividad de cada negocio.", tag: "05" },
  { icon: Sparkles, title: "Inteligencia Artificial", desc: "Integramos IA de forma práctica para automatizar, crear, analizar y optimizar con valor real.", tag: "06" },
  { icon: Bot, title: "Automatización y Robótica", desc: "Conectamos procesos, software, electrónica y sistemas inteligentes para soluciones más eficientes.", tag: "07" },
  { icon: Megaphone, title: "Comunicación Visual", desc: "Contenidos y recursos visuales para explicar mejor una marca, producto o servicio en cada canal.", tag: "08" },
  { icon: Compass, title: "Consultoría Creativa", desc: "Ayudamos a definir qué necesita cada proyecto antes de invertir tiempo y recursos en desarrollarlo.", tag: "09" },
  { icon: Layers, title: "Prototipado e Innovación", desc: "Convertimos ideas en prototipos, maquetas y conceptos para visualizar, probar y mejorar.", tag: "10" },
  { icon: ShoppingBag, title: "Comercio Online", desc: "Creamos y potenciamos proyectos de venta digital con visión global de marca, producto y estrategia.", tag: "11" },
];

export const process = {
  kicker: "CÓMO TRABAJAMOS",
  heading: "NUESTRO PROCESO",
  steps: [
    { n: "01", title: "Escucha & Diagnóstico", desc: "Analizamos tu situación, detectamos oportunidades y entendemos a dónde quieres llegar." },
    { n: "02", title: "Estrategia & Concepto", desc: "Definimos la dirección creativa y tecnológica con un plan claro, coherente y medible." },
    { n: "03", title: "Diseño & Desarrollo", desc: "Damos forma a la solución: marca, diseño, web, tecnología e IA trabajando juntas." },
    { n: "04", title: "Lanzamiento & Evolución", desc: "Ponemos todo en marcha y acompañamos su crecimiento con datos y mejora continua." },
  ],
};

// Banda de llamada a la acción entre Proceso y Contacto
export const ctaBanner = {
  heading: "TU SIGUIENTE NIVEL EMPIEZA CON UNA CONVERSACIÓN",
  sub: "Cuéntanos tu idea, necesidad o reto y te decimos cómo darle forma.",
  cta: "CUÉNTANOS TU PROYECTO",
};

export const contact = {
  kicker: "HABLEMOS",
  heading: "CUÉNTANOS TU PROYECTO",
  subtitle:
    "¿Tienes una idea, una necesidad o un reto? Nosotros le damos forma. Escríbenos y empecemos tu evolución.",
  email: "hola@kromoosolutions.com",
  location: "Operamos en todo el mundo",
  // Microcopy de confianza que aparece bajo el botón de enviar
  note: "Respondemos en menos de 24 horas. Sin compromiso.",
};

export const footer = {
  blurb:
    "Estudio creativo tecnológico. Marketing, tecnología, creatividad y artes gráficas al servicio de tu crecimiento.",
  columns: [
    {
      title: "Servicios",
      links: [
        { label: "Marketing", href: "#servicios" },
        { label: "Branding", href: "#servicios" },
        { label: "Desarrollo Web", href: "#servicios" },
        { label: "Inteligencia Artificial", href: "#servicios" },
        { label: "Comercio Online", href: "#servicios" },
      ],
    },
    {
      title: "Estudio",
      links: [
        { label: "Nosotros", href: "#nosotros" },
        { label: "Proceso", href: "#proceso" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
  ],
  // Redes sociales: pon la URL real para que aparezca el botón.
  // Con url vacía ("") el botón NO se muestra (así evitamos enlaces muertos).
  socials: [
    { label: "Instagram", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "Behance", url: "" },
    { label: "X", url: "" },
  ],
};
