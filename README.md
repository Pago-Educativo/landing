# Página pública de Pago Educativo

HTML, CSS y JS sin compilación. En producción la sirve Caddy en el dominio raíz
(`despliegue/Caddyfile`, carpeta montada en `/srv/landing`).

- Ver en local: `python3 -m http.server 3400` dentro de esta carpeta y abrir http://localhost:3400
- Publicar: `./despliegue/deploy.sh landing` (solo copia los archivos, no compila nada)

La tarjeta de la portada es una simulación del portal (`app.js`): no llama a la API.

## Deploy automático

Cada push a `main` copia los archivos al Droplet (`.github/workflows/deploy.yml`), con los mismos
secrets `DEPLOY_*` que los otros repos. La primera vez hay que correr `./despliegue/deploy.sh landing`
desde la carpeta del proyecto: sube el `docker-compose.yml` que monta la carpeta en Caddy y el
`Caddyfile` que sirve el dominio raíz.
