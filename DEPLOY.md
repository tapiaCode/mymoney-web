# Despliegue de MyMoney Web (Docker Hub + VPS)

Landing estática ultraligera servida con **Caddy 2**. No requiere base de datos ni redeploy cada vez que publiques una nueva versión del APK en GitHub Releases.

---

## 1. Construir y subir a Docker Hub (en tu PC)

```bash
docker login
V=1.0.0
docker build -t TUUSUARIO/mymoney-web:$V .
docker push TUUSUARIO/mymoney-web:$V
```

*(Opcional)* Si cambias el repositorio público de releases, pasa `--build-arg VITE_GITHUB_REPO=tuUsuario/tuRepo`.

---

## 2. Levantar en el VPS (con tu subdominio)

### Opción A — El VPS tiene los puertos 80 y 443 libres (HTTPS automático)

Asegúrate de que tu subdominio apunte a la IP del VPS en DNS, y luego en el servidor:

```bash
mkdir -p ~/mymoney-web && cd ~/mymoney-web
# Copia docker-compose.yml y .env.example desde este repo
cp .env.example .env
nano .env   # Ajusta WEB_IMAGE=TUUSUARIO/mymoney-web:1.0.0 y DOMAIN=tusubdominio.tudominio.com

docker compose pull
docker compose up -d
```

Caddy emitirá automáticamente el certificado SSL/HTTPS con Let's Encrypt en segundos.

### Opción B — Tu VPS ya tiene un proxy Caddy en los puertos 80/443

Si ya corres otro Caddy (por ejemplo el del backend de MyMoney):

1. Copia `deploy/compose.behind-proxy.yml` junto a `docker-compose.yml` renombrado a `docker-compose.override.yml`.
2. En `.env` configura:
   ```env
   WEB_IMAGE=TUUSUARIO/mymoney-web:1.0.0
   DOMAIN=:80
   PROXY_NETWORK=la_red_de_tu_proxy
   ```
   *(Puedes ver la red con `docker inspect <contenedor-proxy> --format '{{range $k,$v := .NetworkSettings.Networks}}{{$k}} {{end}}'`).*
3. En el `Caddyfile` de tu proxy existente agrega:
   ```caddy
   tu-subdominio.tudominio.com {
   	reverse_proxy mymoney-landing:80
   }
   ```
4. Recarga tu proxy y levanta la landing:
   ```bash
   docker exec <contenedor-proxy> caddy reload --config /etc/caddy/Caddyfile
   docker compose pull && docker compose up -d
   ```

---

## 3. Cómo actualizar la landing en el futuro

```bash
# En tu PC
V=1.0.1
docker build -t TUUSUARIO/mymoney-web:$V .
docker push TUUSUARIO/mymoney-web:$V

# En el VPS
sed -i 's/:1.0.0/:1.0.1/' .env
docker compose pull && docker compose up -d
```

> **Recuerda:** Para actualizar **solo el APK**, no necesitas reconstruir ni subir esta imagen Docker. Basta con publicar un nuevo Release en GitHub con el archivo `mymoney.apk` (ver `docs/RELEASE_PIPELINE_PLAN.md`).
