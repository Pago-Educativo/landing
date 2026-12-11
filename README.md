# Página pública de Pago Educativo

HTML, CSS y JS sin compilación, en `public/`. Se publica en **Cloudflare Pages**
(dominio raíz `pagoeducativo.com`), separada del Droplet: si el servidor falla, la página sigue arriba.

- Ver en local: `python3 -m http.server 3400 -d public` y abrir http://localhost:3400
- Publicar: push a `main`. Cloudflare Pages la publica sola; cada rama o PR tiene su vista previa.
- `public/_headers`: cabeceras de seguridad y caché que aplica Pages.

La tarjeta de la portada es una simulación del portal (`public/app.js`): no llama a la API.

## Configuración en Cloudflare Pages (una sola vez)

1. **Workers & Pages → Create → Pages → Connect to Git** → autoriza la organización
   `Pago-Educativo` y elige el repo `landing`.
2. Rama de producción `main`. *Framework preset*: **None**. *Build command*: vacío.
   *Build output directory*: **`public`**.
3. En el proyecto → **Custom domains** → agrega `pagoeducativo.com`. Antes hay que borrar el registro
   `A @` que apunta al Droplet (DNS → Records); Pages crea el suyo solo.
4. Opcional, para que `www` tampoco dependa del Droplet: agrega `www.pagoeducativo.com` como otro
   dominio en Pages y crea una regla en **Rules → Redirect Rules** (`www.pagoeducativo.com/*` →
   `https://pagoeducativo.com/${1}`, 301). Mientras no se haga, Caddy redirige `www` al dominio raíz.
