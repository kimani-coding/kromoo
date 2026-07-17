# Kromoo Solutions

Web corporativa de [Kromoo Solutions](https://kromoosolutions.com) — estudio creativo tecnológico.

## Stack

React 19 · Vite · Tailwind CSS · Three.js (react-three-fiber)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # genera dist/
npm run preview  # prueba el build en local
```

## Estructura

- `src/content.js` — textos y contenido del sitio
- `src/components/` — secciones de la página
- `index.html` — meta tags y SEO

El formulario de contacto usa Web3Forms; requiere `VITE_WEB3FORMS_KEY` (ver `.env.example`).

## Deploy

Push a `main` despliega automáticamente en Vercel.

---

© Kromoo Solutions. Todos los derechos reservados.
