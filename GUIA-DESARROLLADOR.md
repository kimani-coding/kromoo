# Guía del desarrollador — Kromoo Solutions Web

Todo lo que necesitas para editar, mantener y desplegar la web. Stack: **React 19 + Vite + Tailwind CSS + Three.js** (react-three-fiber). Es una SPA estática de una sola página: no hay backend.

---

## 1. Arrancar en local

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:3000
npm run build   # genera dist/ (build de producción)
npm run preview # prueba el build en local
```

Requiere Node.js 20+.

---

## 2. Mapa del proyecto — dónde tocar cada cosa

```
index.html                  → SEO: título, descripción, Open Graph, JSON-LD, fuentes de Google
vercel.json                 → cabeceras de caché y seguridad en Vercel
public/
  og.png                    → imagen de previsualización al compartir (1200×630)
  robots.txt / sitemap.xml  → SEO (contienen el dominio kromoosolutions.com)
  favicon.svg               → icono de pestaña
  apple-touch-icon.png      → icono al guardar en pantalla de inicio (iOS)
  icon-192/512.png          → iconos PWA/Android (declarados en site.webmanifest)
  site.webmanifest          → nombre e iconos de la web como "app"
src/
  content.js                → ★ TODOS LOS TEXTOS DE LA WEB ★
  App.jsx                   → orden de las secciones de la página
  index.css                 → estilos globales, tipografía, animaciones (reveal, marquee, carga)
  assets/kromoo-logo.png    → logo
  hooks/useReveal.js        → animación de aparición al hacer scroll
  components/
    Navbar.jsx              → menú superior (fijo, con versión móvil)
    Hero.jsx                → portada: titular, CTAs, microcopy, cinta marquee
    Background3D.jsx        → fondo 3D del hero (nebulosas, estrellas)
    Services.jsx            → rejilla de servicios
    About.jsx               → sección "Nosotros" + estadísticas + etiquetas
    Process.jsx             → los 4 pasos del proceso
    CtaBanner.jsx           → banda azul de CTA entre Proceso y Contacto
    Contact.jsx             → formulario de contacto (Web3Forms + respaldo mailto)
    Footer.jsx              → pie: columnas de enlaces y redes sociales
    LoadingScreen.jsx       → pantalla de carga inicial
```

### La regla de oro: casi todo se edita en `src/content.js`

Titulares, subtítulos, servicios, pasos del proceso, textos del footer, email de contacto… todo vive ahí, comentado. Los componentes solo pintan lo que hay en ese archivo. Cosas concretas:

- **Redes sociales** (`footer.socials`): pon la URL real en `url: ""` y el botón aparecerá solo en el footer. Con la URL vacía el botón no se muestra (así no hay enlaces muertos, que matan la confianza).
- **Microcopy de confianza del formulario**: `contact.note`.
- **Banda CTA intermedia**: `ctaBanner` (título, subtítulo y texto del botón).
- **Iconos de servicios**: son de [lucide.dev/icons](https://lucide.dev/icons). Para cambiar uno, impórtalo arriba de `content.js` y úsalo en el servicio.

### Colores de marca

Definidos en `tailwind.config.js` (`ink #07070b`, `panel #090910`, `accent #4f7fff`, `accent-dark #3d6bf0`). Algunos componentes usan los hex directamente (`#4f7fff`): si algún día cambias el azul de marca, haz buscar-y-reemplazar de `4f7fff` y `3d6bf0` en `src/`.

### Tipografía — cuidado con Anton

La fuente de titulares (Anton) dibuja las tildes de las mayúsculas (Í, Ó, É) **1.10em por encima de la línea de base**, y una coma baja −0.12em (medido sobre el archivo de la fuente). Dos renglones necesitan como mínimo **1.23** de interlineado para no tocarse; `.font-display` en `src/index.css` fija `line-height: 1.28 !important`. El `!important` no es capricho: las utilidades responsive de Tailwind (`md:text-6xl`, etc.) fijan `line-height: 1` y quedan después en el CSS compilado — sin él, ganan ellas y las tildes se solapan. **No quites el `!important`, no bajes de 1.25 y no añadas clases `leading-` a titulares.**

---

## 3. Formulario de contacto (Web3Forms)

El formulario envía email real mediante [Web3Forms](https://web3forms.com) (gratis, sin backend):

1. Entra en web3forms.com con `hola@kromoosolutions.com` → te envían una clave de acceso.
2. **En local**: copia `.env.example` como `.env` y pega la clave en `VITE_WEB3FORMS_KEY=`. Reinicia `npm run dev`.
3. **En Vercel**: Settings → Environment Variables → añade `VITE_WEB3FORMS_KEY` con la clave → redeploy.

**Sin clave configurada no se pierde nada**: el formulario abre el programa de correo del visitante (mailto) como respaldo. Aun así, configúrala antes de lanzar — el mailto convierte mucho peor.

El formulario incluye validación, honeypot anti-spam y estados de envío (enviando / enviado / error). Todo en `src/components/Contact.jsx`.

---

## 4. Desplegar: GitHub → Vercel

### Primera vez

```bash
# 1. Repositorio (desde la carpeta del proyecto)
git init
git add .
git commit -m "Web Kromoo Solutions lista para producción"

# 2. Crea un repo vacío en github.com (privado está bien) y conéctalo
git remote add origin https://github.com/TU_USUARIO/kromoo-web.git
git branch -M main
git push -u origin main
```

3. En [vercel.com](https://vercel.com): **Add New → Project → Import** el repo de GitHub.
4. Vercel detecta Vite solo. No cambies nada: framework *Vite*, build `npm run build`, output `dist`.
5. Añade la variable `VITE_WEB3FORMS_KEY` (paso del punto 3) y pulsa **Deploy**.
6. **Dominio**: Project → Settings → Domains → añade `kromoosolutions.com` (y `www`). Vercel te da los registros DNS para poner en tu registrador.

`.gitignore` ya excluye `node_modules/`, `dist/` y `.env` — la clave nunca sube al repo.

### Actualizaciones (día a día)

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

Cada push a `main` despliega automáticamente. Cada pull request genera una URL de previsualización.

---

## 5. SEO — si algún día cambia el dominio

El dominio `kromoosolutions.com` está escrito en 3 sitios: `index.html` (canonical, og:url, og:image y JSON-LD), `public/robots.txt` y `public/sitemap.xml`. Buscar-y-reemplazar y listo.

Tras el primer despliegue conviene dar de alta el dominio en [Google Search Console](https://search.google.com/search-console) y enviar el sitemap.

---

## 6. Decisiones de conversión ya aplicadas

Para que sepas el porqué de las cosas (y no las deshagas sin querer):

- **CTA principal del hero** ("EMPEZAR AHORA") es el botón lleno azul y lleva a contacto; el secundario ("VER SERVICIOS") es el de contorno. El botón más visible debe apuntar siempre a la acción de negocio.
- **Microcopy de confianza** bajo los CTAs del hero y bajo el botón del formulario ("Respuesta en menos de 24 h…"): reduce la fricción de escribir. Si el compromiso de 24 h cambia, edítalo en `Hero.jsx` y `content.js`.
- **Banda CTA** entre Proceso y Contacto: recaptura al visitante que llega hasta ahí con una sola acción posible.
- **Redes sin URL, ocultas**: un enlace muerto en el footer resta credibilidad; se activan solas al poner la URL en `content.js`.
- **Anclas del footer corregidas**: cada enlace lleva a su sección real.

---

## 7. Checklist antes de lanzar

- [ ] Clave de Web3Forms configurada en Vercel y probada (envíate un mensaje de prueba)
- [ ] URLs reales de redes sociales en `content.js` (o dejarlas vacías)
- [ ] Dominio conectado en Vercel con HTTPS activo
- [ ] Compartir la URL por WhatsApp/Slack para comprobar que sale la imagen OG
- [ ] Dar de alta en Google Search Console y enviar `sitemap.xml`
