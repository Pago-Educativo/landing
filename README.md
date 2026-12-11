# Página pública de Pago Educativo

HTML, CSS y JS sin compilación, en `public/`. Se publica en **Cloudflare Workers** (archivos estáticos, configurados en `wrangler.jsonc`)
(dominio raíz `pagoeducativo.com`), separada del Droplet: si el servidor falla, la página sigue arriba.

- Ver en local: `python3 -m http.server 3400 -d public` y abrir http://localhost:3400
- Publicar: push a `main`. Cloudflare la publica sola; cada rama tiene su vista previa.
- `public/_headers`: cabeceras de seguridad y caché que aplica Cloudflare.

La tarjeta de la portada es una simulación del portal (`public/app.js`): no llama a la API.

## Configuración en Cloudflare (una sola vez)

1. **Workers & Pages → Create → Import a repository** → repo `Pago-Educativo/landing`.
   *Build command* vacío; *Deploy command* `npx wrangler deploy` (el que viene por defecto).
2. En el Worker → **Settings → Domains & Routes → Add → Custom domain** → `pagoeducativo.com`.
   Antes hay que borrar el registro `A @` que apunta al Droplet, si existe (DNS → Records).
3. Opcional, para que `www` tampoco dependa del Droplet: agrega también `www.pagoeducativo.com`
   como dominio del Worker y crea una regla en **Rules → Redirect Rules** (patrón comodín
   `https://www.pagoeducativo.com/*` → `https://pagoeducativo.com/${1}`, 301).
   Mientras no se haga, Caddy redirige `www` al dominio raíz.
