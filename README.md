# Resolvia · web

Web estática (HTML + CSS + JS) con asistente de IA conectado a Groq mediante una función de Vercel.

## Estructura
- `index.html` – la página
- `css/styles.css` – estilos (colores en las variables de `:root`: `--g1`, `--g2`, `--nv`, `--bg`)
- `js/config.js` – correo de contacto, modelo de Groq y ruta del asistente
- `js/app.js` – servicios, planes, tabla "qué incluye", pasos, herramientas y asistente
- `api/chat.js` – proxy que guarda tu clave de Groq en el servidor
- `aviso-legal.html`, `privacidad.html`, `cookies.html` – **plantillas**: rellena los [corchetes] y que las revise un gestor

## Publicar en Vercel
1. Sube la carpeta a un repositorio de GitHub (o arrástrala a Vercel).
2. En Vercel crea el proyecto con esa carpeta como raíz (no necesita build).
3. En *Settings → Environment Variables* añade `GROQ_API_KEY` con tu clave (`gsk_...`). Opcional: `GROQ_MODEL`.
4. Haz *Redeploy*. El botón de chat ya responderá.

Si abres `index.html` directamente en el navegador, el chat no funcionará (necesita `/api/chat`). Para probarlo en local usa `npx vercel dev`.

## Qué cambiar
- Correo: `CONFIG.EMAIL` en `js/config.js`.
- Precios, textos y tabla: `PLANS`, `ROWS`, `SERVICES` en `js/app.js`. El asistente lee estos mismos datos, así que se actualiza solo.
- Pago anual: ahora son 10 mensualidades (2 meses gratis). Se calcula en la función `price` de `js/app.js`.
- Logo e iconos: se cargan de tu web de Lovable (`ASSETS` en `js/config.js`). Descárgalos a una carpeta `assets/` y cambia esa ruta antes de apagar la web de Lovable.
- Formulario: abre el correo del usuario con los datos. Para recibir envíos sin que dependa de su correo, usa Formspree, Resend o similar.

## Seguridad del chat
`api/chat.js` limita el tamaño y el número de mensajes, pero no tiene límite de uso por visitante. Si la web tiene mucho tráfico, añade un límite de peticiones (por ejemplo con Upstash o el firewall de Vercel).
