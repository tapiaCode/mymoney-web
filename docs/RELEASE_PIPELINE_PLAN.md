# Plan de Releases Automáticos en GitHub para MyMoney (`/mnt/drive1tb/development/jtapia/mymoney`)

Este plan explica cómo funcionan las descargas directas mediante **GitHub Releases** para que cada vez que compiles una actualización de **MyMoney** en `/mnt/drive1tb/development/jtapia/mymoney`, el archivo `mymoney.apk` quede disponible **al instante** en esta landing page sin tocar la web ni el VPS.

---

## 1. Arquitectura recomendada (Privacidad del código + Descarga pública)

Actualmente tu repositorio de la app (`tapiaCode/mymoney`) es **PRIVADO** (`visibility: PRIVATE`).
**Dato clave:** En GitHub, los enlaces de descarga de Releases dentro de un repositorio **privado** exigen autenticación (devuelven `404` a tus clientes en el navegador).

Por eso los desarrolladores usan esta separación limpia:

1. **`tapiaCode/mymoney` (PRIVADO):** Guarda todo tu código fuente, backend, reglas de negocio y workflows de compilación. Nadie externo ve tu código.
2. **`tapiaCode/mymoney-web` (PÚBLICO):** Guarda esta landing page y recibe únicamente los **Releases públicos compilados (`mymoney.apk`)**.
3. **URL permanente del botón de descarga:**
   ```text
   https://github.com/tapiaCode/mymoney-web/releases/latest/download/mymoney.apk
   ```
   Y la landing consulta automáticamente:
   ```text
   https://api.github.com/repos/tapiaCode/mymoney-web/releases/latest
   ```
   para actualizar en vivo la **versión (`v1.0.1`, `v1.0.2`, ...)**, el **tamaño exacto en MB**, la **fecha** y el **SHA-256**.

---

## 2. Preparación única (10 minutos, una sola vez)

### Paso A — Crear el repo público `tapiaCode/mymoney-web`
1. Crea el repositorio **público** `tapiaCode/mymoney-web` en GitHub y haz `git push` de este proyecto (`mymoney-web`).

### Paso B — Tener tu Keystore de firma Android (`.jks`)
En `/mnt/drive1tb/development/jtapia/mymoney/app` (si aún no lo creaste siguiendo `DEPLOY.md`):

```bash
cd /mnt/drive1tb/development/jtapia/mymoney/app
keytool -genkeypair -v -keystore mymoney-release.jks -alias mymoney -keyalg RSA -keysize 2048 -validity 10000
```
> **Guarda `mymoney-release.jks` y sus contraseñas en un lugar seguro** (y nunca lo subas a Git). Si pierdes este archivo, Android no dejará actualizar la app encima de instalaciones anteriores.

---

## 3. Dos formas de publicar cada nueva versión del APK

Puedes elegir la automatización total en la nube (**Opción 1: GitHub Actions**) o publicación directa en ~15 segundos desde tu PC (**Opción 2: Script local con `gh`**). Ambas suben el archivo `mymoney.apk` a `tapiaCode/mymoney-web`.

---

### Opción 1 (Automática al hacer `git push --tags`): GitHub Actions en `tapiaCode/mymoney`

#### 3.1.1 Configurar Secrets en `tapiaCode/mymoney` (privado)
1. Convierte tu `.jks` a base64 en tu terminal:
   ```bash
   base64 -w0 /ruta/a/mymoney-release.jks
   ```
2. Crea un **Fine-grained Personal Access Token** en GitHub (`Settings → Developer settings → Fine-grained tokens`):
   - **Repository access:** Only select repositories → `tapiaCode/mymoney-web`
   - **Permissions:** `Contents: Read and write`
3. Guarda estos secrets en `tapiaCode/mymoney` (con `gh secret set` o desde la web):
   - `VITE_API_URL` → `https://tu-api.tudominio.com/api`
   - `VITE_GOOGLE_WEB_CLIENT_ID` → `774335820179-pu9h7v20272j9u3592ai3sq2fcn4dmou.apps.googleusercontent.com`
   - `ANDROID_KEYSTORE_BASE64` → el texto base64 de tu `.jks`
   - `ANDROID_KEYSTORE_PASS` → contraseña del keystore
   - `ANDROID_KEY_ALIAS` → `mymoney`
   - `ANDROID_KEY_PASS` → contraseña de la llave
   - `RELEASE_REPO_TOKEN` → tu Fine-grained token con permiso sobre `tapiaCode/mymoney-web`

#### 3.1.2 Archivo `.github/workflows/release-apk.yml` para agregar en `/mnt/drive1tb/development/jtapia/mymoney`

```yaml
name: Build & Publish MyMoney APK

on:
  push:
    tags:
      - 'v*' # Se dispara automáticamente al subir un tag como v1.0.1

jobs:
  build-and-release:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout código privado
        uses: actions/checkout@v4

      - name: Setup Node 22
        uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
          cache-dependency-path: app/package-lock.json

      - name: Setup Java 17
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Setup Android SDK
        uses: android-actions/setup-android@v3

      - name: Instalar dependencias y compilar frontend Capacitor
        working-directory: app
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
          VITE_GOOGLE_WEB_CLIENT_ID: ${{ secrets.VITE_GOOGLE_WEB_CLIENT_ID }}
        run: |
          npm ci
          npx vite build --mode production
          npx cap sync android

      - name: Compilar Release Android
        working-directory: app/android
        run: ./gradlew assembleRelease

      - name: Alinear y firmar APK
        env:
          ANDROID_KEYSTORE_BASE64: ${{ secrets.ANDROID_KEYSTORE_BASE64 }}
          ANDROID_KEYSTORE_PASS: ${{ secrets.ANDROID_KEYSTORE_PASS }}
          ANDROID_KEY_ALIAS: ${{ secrets.ANDROID_KEY_ALIAS }}
          ANDROID_KEY_PASS: ${{ secrets.ANDROID_KEY_PASS }}
        run: |
          echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > keystore.jks
          BUILD_TOOLS=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -n 1)
          UNSIGNED="app/android/app/build/outputs/apk/release/app-release-unsigned.apk"
          "$BUILD_TOOLS/zipalign" -p -f 4 "$UNSIGNED" aligned.apk
          "$BUILD_TOOLS/apksigner" sign \
            --ks keystore.jks \
            --ks-pass "pass:$ANDROID_KEYSTORE_PASS" \
            --ks-key-alias "$ANDROID_KEY_ALIAS" \
            --key-pass "pass:$ANDROID_KEY_PASS" \
            --out mymoney.apk \
            aligned.apk
          rm -f keystore.jks aligned.apk
          sha256sum mymoney.apk > sha256.txt

      - name: Publicar Release en repo público tapiaCode/mymoney-web
        env:
          GH_TOKEN: ${{ secrets.RELEASE_REPO_TOKEN }}
        run: |
          TAG="${GITHUB_REF_NAME}"
          SHA=$(awk '{print $1}' sha256.txt)
          NOTES="Release oficial de MyMoney ${TAG} (Santa Cruz, Bolivia).

          SHA-256: \`${SHA}\`"
          if gh release view "$TAG" -R tapiaCode/mymoney-web >/dev/null 2>&1; then
            gh release upload "$TAG" mymoney.apk --clobber -R tapiaCode/mymoney-web
            gh release edit "$TAG" --notes "$NOTES" -R tapiaCode/mymoney-web
          else
            gh release create "$TAG" mymoney.apk \
              -R tapiaCode/mymoney-web \
              --title "MyMoney ${TAG}" \
              --notes "$NOTES"
          fi
```

#### 3.1.3 Flujo cada vez que actualices la app
1. Sube `versionCode` (+1) y `versionName` (ej. `"1.0.1"`) en `/mnt/drive1tb/development/jtapia/mymoney/app/android/app/build.gradle`.
2. Haz commit y crea el tag:
   ```bash
   git add .
   git commit -m "release: v1.0.1"
   git tag v1.0.1
   git push origin main --tags
   ```
3. En ~3 minutos el archivo `mymoney.apk` firmado aparece en `tapiaCode/mymoney-web/releases/latest/download/mymoney.apk` y tu landing ya muestra `v1.0.1` automáticamente.

---

### Opción 2 (Local en 15 segundos usando `gh`): Script `scripts/publish-release.sh`

Como ya tienes `gh` autenticado con tu cuenta `tapiaCode`, puedes compilar en tu máquina y subir el release directo a `tapiaCode/mymoney-web` con un solo comando:

```bash
#!/usr/bin/env bash
set -euo pipefail

# Uso: ./scripts/publish-release.sh v1.0.1 /ruta/a/mymoney-release.jks
TAG="${1:?Indica la versión/tag, ej: v1.0.1}"
KEYSTORE="${2:?Indica la ruta a tu .jks}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$ROOT_DIR/app"
npm ci
npx vite build --mode production
npx cap sync android

cd "$ROOT_DIR/app/android"
./gradlew assembleRelease

BUILD_TOOLS=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -n 1)
UNSIGNED="app/build/outputs/apk/release/app-release-unsigned.apk"
OUT_APK="/tmp/mymoney-${TAG}.apk"

"$BUILD_TOOLS/zipalign" -p -f 4 "$UNSIGNED" /tmp/aligned.apk
"$BUILD_TOOLS/apksigner" sign --ks "$KEYSTORE" --out /tmp/mymoney.apk /tmp/aligned.apk
rm -f /tmp/aligned.apk

SHA=$(sha256sum /tmp/mymoney.apk | awk '{print $1}')
NOTES="Release oficial de MyMoney ${TAG} (Santa Cruz, Bolivia).

SHA-256: \`${SHA}\`"

gh release create "$TAG" /tmp/mymoney.apk \
  -R tapiaCode/mymoney-web \
  --title "MyMoney ${TAG}" \
  --notes "$NOTES"

rm -f /tmp/mymoney.apk
echo "Publicado en: https://github.com/tapiaCode/mymoney-web/releases/latest/download/mymoney.apk"
```

---

## 4. Verificación cuando publiques el primer Release

1. Comprueba en terminal que el endpoint público devuelve `200 OK` y el archivo `mymoney.apk`:
   ```bash
   curl -I -L https://github.com/tapiaCode/mymoney-web/releases/latest/download/mymoney.apk
   ```
2. Abre tu landing page: automáticamente mostrará la versión del tag, el tamaño real del APK, la fecha de publicación y el hash SHA-256 para tus clientes.
