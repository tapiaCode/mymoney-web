# MyMoney Web — Landing Promocional Oficial

Landing page promocional de **MyMoney** (creada en **Santa Cruz de la Sierra, Bolivia** por [tapiaCode](https://github.com/tapiaCode)) con descarga directa del último APK desde **GitHub Releases**, demo interactivo del sistema, simulador real de cuotas y guía visual de instalación en Android.

## Características clave

- **Descarga automática desde GitHub Releases**: apunta siempre a `https://github.com/tapiaCode/mymoney-web/releases/latest/download/mymoney.apk` e hidrata versión, peso, fecha y SHA-256 en vivo desde la API pública de GitHub Releases (`src/config/release.js`).
- **Licencia accesible**: `7 días gratis sin tarjeta` y luego `Bs. 50 / mes` (pago por QR Simple Bolivia).
- **Lista para Docker Hub + VPS**: `Dockerfile` multi-stage con Caddy 2 + `docker-compose.yml` + `deploy/compose.behind-proxy.yml`.

## Documentación

- **Despliegue en Docker Hub + VPS:** ver [DEPLOY.md](DEPLOY.md)
- **Plan de automatización de Releases APK en `tapiaCode/mymoney`:** ver [docs/RELEASE_PIPELINE_PLAN.md](docs/RELEASE_PIPELINE_PLAN.md)

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```
