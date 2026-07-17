# Kromoo HQ — Estructura del Discord

Servidor privado de trabajo para los dos socios de Kromoo. Icono del servidor: `public/icon-512.png` (la Ⓢ de la marca).

## Categorías y canales

### 📌 GENERAL
| Canal | Tipo | Para qué |
|---|---|---|
| `📣-anuncios` | texto | Decisiones importantes y acuerdos. Solo lo que no debe perderse en el chat. |
| `💬-general` | texto | Conversación del día a día. |
| `🎙️ Reunión` | voz | Llamadas de trabajo. |
| `🎧 Cowork` | voz | Estar conectados en silencio mientras cada uno trabaja. |

### 🎨 KROMOO
| Canal | Tipo | Para qué |
|---|---|---|
| `🧠-ideas` | texto | Ideas sueltas de negocio, marca, servicios. Nada se pierde. |
| `📋-tareas` | texto | Qué hay que hacer y quién lo lleva (aquí trabaja el bot de recordatorios). |
| `📁-recursos` | texto | Enlaces útiles, material de marca, referencias. ⚠️ Nunca contraseñas ni claves. |
| `🤝-clientes` | texto | Leads, presupuestos y estado de cada cliente. |

### 🛠️ DEV
| Canal | Tipo | Para qué |
|---|---|---|
| `🖥️-developing` | texto | Conversación técnica de la web y proyectos. |
| `⚙️-commits` | texto | Aquí llegan solos los push de GitHub (webhook). Solo lectura. |
| `🐛-bugs` | texto | Un mensaje por bug; se marca con ✅ al resolverse. |
| `🚀-deploys` | texto | Avisos de despliegues en Vercel y URLs de preview. |

## Roles

- **Fundador** (color azul kromoo `#4f7fff`): tú y tu socio, permisos de administrador.
- **Bots**: rol para los bots, sin permisos de administración global.
- `@everyone`: sin permisos de invitación (el servidor es privado; las invitaciones las creáis vosotros a mano si algún día entra alguien).

## Integraciones

### GitHub → #⚙️-commits (sin bot, webhook nativo)
1. En Discord: rueda del canal `⚙️-commits` → Integraciones → Webhooks → Nuevo webhook → copiar URL.
2. En GitHub: repo → Settings → Webhooks → Add webhook.
   - Payload URL: la URL copiada **añadiéndole `/github` al final** (importante).
   - Content type: `application/json`.
   - Eventos: "Just the push event" (o añade *Pull requests* si trabajáis con PRs).
3. Cada push aparecerá automáticamente en el canal.

### Vercel → #🚀-deploys
Vercel no tiene integración nativa con Discord. Opción simple y gratis: en `🚀-deploys` crear otro webhook de Discord y usar un conector tipo [vercel-discord-webhook] o simplemente mirar los deploys en el bot de GitHub (cada push = deploy). Para empezar, con `⚙️-commits` os sobra.

### Bot de recordatorios
**Reminder Bot** (reminder-bot.com, gratuito): `/remind` para recordatorios puntuales o recurrentes ("todos los lunes a las 10: revisar leads"). Invitación desde su web oficial → autorizar solo en Kromoo HQ → asignarle el rol Bots.

## Buenas costumbres (para que no muera el servidor)

- Lo importante se decide o se resume en `📣-anuncios`; el chat es volátil.
- Un hilo por cliente en `🤝-clientes` mantiene cada historia junta.
- Reaccionar con ✅ a lo resuelto (bugs, tareas) en vez de borrar mensajes.
