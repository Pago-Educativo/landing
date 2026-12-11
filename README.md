# Página pública de Pago Educativo

HTML, CSS y JS sin compilación, en `public/`. Se publica en **Cloudflare Pages** (proyecto `landing`, `landing-7pz.pages.dev`)
(dominio raíz `pagoeducativo.com`), separada del Droplet: si el servidor falla, la página sigue arriba.

- Ver en local: `python3 -m http.server 3400 -d public` y abrir http://localhost:3400
- Publicar: push a `main`. Cloudflare la publica sola; cada rama tiene su vista previa.
- `public/_headers`: cabeceras de seguridad y caché que aplica Cloudflare.

La tarjeta de la portada es una simulación del portal (`public/app.js`): no llama a la API.

## Configuración en Cloudflare Pages (una sola vez)

1. **Workers & Pages → Create → Pages → Connect to Git** → repo `Pago-Educativo/landing`.
   Rama `main`, *Framework preset* **None**, *Build command* vacío, *Build output directory* **`public`**.
2. En el proyecto → **Custom domains** → `pagoeducativo.com`. Antes hay que borrar el registro
   `A @` que apunta al Droplet, si existe (DNS → Records); Pages crea el suyo.
3. Opcional, para que `www` tampoco dependa del Droplet: agrega también `www.pagoeducativo.com`
   en Custom domains y crea una regla en **Rules → Redirect Rules** (patrón comodín
   `https://www.pagoeducativo.com/*` → `https://pagoeducativo.com/${1}`, 301).
   Mientras no se haga, Caddy redirige `www` al dominio raíz.
