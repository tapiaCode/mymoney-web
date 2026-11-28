<script setup>
import { ref, onMounted, watch } from 'vue'
import QRCode from 'qrcode'
import {
  Download,
  ShieldCheck,
  Smartphone,
  Check,
  Copy,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Github,
  ExternalLink,
} from 'lucide-vue-next'
import { RELEASE, whatsappUrl } from '@/config/release.js'

defineEmits(['download'])

const selectedBrand = ref('samsung')
const copiedHash = ref(false)
const qrSvg = ref('')

const brands = [
  {
    id: 'samsung',
    label: 'Samsung / Android',
    menuPath: 'Ajustes → Aplicaciones → Acceso especial → Instalar aplicaciones desconocidas → Chrome → Permitir desde esta fuente',
  },
  {
    id: 'xiaomi',
    label: 'Xiaomi / Redmi / POCO',
    menuPath: 'Toca "Configuración" en el aviso → Activa "Confiar en esta fuente" → Acepta la cuenta regresiva de 10s',
  },
  {
    id: 'motorola',
    label: 'Motorola / Honor',
    menuPath: 'Toca "Configuración" en el diálogo emergente → Activa "Permitir de esta fuente" → Presiona Atrás e Instala',
  },
  {
    id: 'huawei',
    label: 'Huawei (sin Play Store)',
    menuPath: 'Abre el APK desde Archivos → Toca "Permitir" verificación local → Presiona "Instalar". Funciona 100% sin Google Play',
  },
]

const currentBrand = () => brands.find((b) => b.id === selectedBrand.value) ?? brands[0]

async function renderQr() {
  try {
    qrSvg.value = await QRCode.toString(RELEASE.apkUrl, {
      type: 'svg',
      margin: 1,
      width: 168,
      color: {
        dark: '#0F1C18',
        light: '#FFFFFF',
      },
    })
  } catch {
    qrSvg.value = ''
  }
}

async function copySha() {
  if (!RELEASE.sha256) return
  try {
    await navigator.clipboard.writeText(RELEASE.sha256)
    copiedHash.value = true
    setTimeout(() => {
      copiedHash.value = false
    }, 2200)
  } catch {
    // ignore clipboard errors
  }
}

onMounted(renderQr)
watch(() => RELEASE.apkUrl, renderQr)
</script>

<template>
  <section id="instalar" class="bg-alabaster py-20 text-alabaster-ink sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Heading -->
      <div class="max-w-3xl">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-brand"
        >
          Guía paso a paso
        </span>
        <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Cómo descargar e instalar el APK en 2 minutos
        </h2>
        <p class="mt-3 text-base text-alabaster-muted">
          Como MyMoney no pasa por Google Play Store, Android te pedirá un permiso único para instalar desde tu navegador.
          Es completamente normal y seguro.
        </p>
      </div>

      <!-- Why Direct APK Trust Banner -->
      <div
        class="mt-8 grid gap-4 rounded-3xl border border-emerald-brand/20 bg-white p-6 shadow-sm md:grid-cols-3"
      >
        <div class="flex min-w-0 gap-3">
          <ShieldCheck class="h-6 w-6 shrink-0 text-emerald-brand" />
          <div class="min-w-0">
            <h3 class="text-sm font-extrabold">¿Por qué fuera de Google Play?</h3>
            <p class="mt-1 text-xs leading-relaxed text-alabaster-muted">
              Google bloquea apps de préstamos privados sin importar su legalidad. Publicar cada release en GitHub nos
              permite lanzar mejoras y soporte en horas.
            </p>
          </div>
        </div>
        <div class="flex min-w-0 gap-3">
          <Smartphone class="h-6 w-6 shrink-0 text-emerald-brand" />
          <div class="min-w-0">
            <h3 class="text-sm font-extrabold">Compatible con cualquier Android</h3>
            <p class="mt-1 text-xs leading-relaxed text-alabaster-muted">
              Funciona desde {{ RELEASE.minAndroid }} en adelante, incluidos Huawei sin servicios de Google y equipos de
              gama básica (solo {{ RELEASE.sizeLabel }}).
            </p>
          </div>
        </div>
        <div class="flex min-w-0 gap-3">
          <CheckCircle2 class="h-6 w-6 shrink-0 text-coin-dark" />
          <div class="min-w-0">
            <h3 class="text-sm font-extrabold">100% libre de anuncios y virus</h3>
            <p class="mt-1 text-xs leading-relaxed text-alabaster-muted">
              Compilado directamente desde nuestro código fuente oficial en Santa Cruz, servido desde los releases
              oficiales de GitHub con cifrado HTTPS.
            </p>
          </div>
        </div>
      </div>

      <!-- Brand Selector -->
      <div class="mt-10">
        <p class="text-xs font-extrabold uppercase tracking-wider text-alabaster-muted">
          Elige la marca de tu celular para ver el paso exacto:
        </p>
        <div class="mt-3 flex flex-wrap gap-2">
          <button
            v-for="b in brands"
            :key="b.id"
            type="button"
            class="rounded-xl border px-3.5 py-2.5 text-xs font-bold transition sm:px-4"
            :class="
              selectedBrand === b.id
                ? 'border-emerald-brand bg-emerald-brand text-white shadow-md shadow-emerald-brand/20'
                : 'border-alabaster-line bg-white text-alabaster-ink hover:border-emerald-brand/40'
            "
            @click="selectedBrand = b.id"
          >
            {{ b.label }}
          </button>
        </div>
      </div>

      <!-- 4 Visual Steps -->
      <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <!-- Step 1 -->
        <article class="flex min-w-0 flex-col justify-between rounded-3xl border border-alabaster-line bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-brand text-sm font-extrabold text-white">
                1
              </span>
              <span class="text-[11px] font-bold uppercase tracking-wider text-alabaster-muted">Descarga</span>
            </div>
            <h3 class="mt-4 text-lg font-extrabold">Descarga el archivo APK</h3>
            <p class="mt-2 text-xs leading-relaxed text-alabaster-muted">
              Presiona <strong>Descargar último APK</strong>. Si Chrome muestra <em>"Es posible que el archivo sea dañino"</em>, es
              el aviso estándar para cualquier APK externo; toca <strong>Descargar de todos modos</strong>.
            </p>
          </div>
          <!-- Mock Android Chrome Dialog -->
          <div class="mt-5 rounded-2xl border border-alabaster-line bg-alabaster-sunken p-3.5 text-[11px]">
            <p class="truncate font-bold text-alabaster-ink">¿Descargar {{ RELEASE.apkFileName }}?</p>
            <p class="mt-0.5 text-[10px] text-alabaster-muted">{{ RELEASE.sizeLabel }} · Archivo de aplicación Android</p>
            <div class="mt-2.5 flex justify-end gap-2">
              <span class="rounded-lg px-2 py-1 text-[10px] font-semibold text-alabaster-muted">Cancelar</span>
              <span class="rounded-lg bg-emerald-brand px-2.5 py-1 text-[10px] font-bold text-white">
                Descargar de todos modos
              </span>
            </div>
          </div>
        </article>

        <!-- Step 2 -->
        <article class="flex min-w-0 flex-col justify-between rounded-3xl border border-alabaster-line bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-brand text-sm font-extrabold text-white">
                2
              </span>
              <span class="text-[11px] font-bold uppercase tracking-wider text-alabaster-muted">Permiso único</span>
            </div>
            <h3 class="mt-4 text-lg font-extrabold">Permite instalar desde esta fuente</h3>
            <p class="mt-2 text-xs leading-relaxed text-alabaster-muted">
              Abre el archivo descargado desde tus notificaciones o la carpeta <em>Descargas</em>. En tu
              <strong>{{ currentBrand().label }}</strong>:
            </p>
            <p class="mt-2 rounded-xl bg-emerald-soft/70 p-2.5 text-[11px] font-semibold text-emerald-brand">
              {{ currentBrand().menuPath }}
            </p>
          </div>
          <!-- Mock Toggle Switch -->
          <div class="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-alabaster-line bg-alabaster-sunken px-3.5 py-3 text-[11px]">
            <span class="font-bold text-alabaster-ink">Permitir desde esta fuente</span>
            <span class="inline-flex h-5 w-9 shrink-0 items-center justify-end rounded-full bg-emerald-brand p-0.5">
              <span class="h-4 w-4 rounded-full bg-white shadow" />
            </span>
          </div>
        </article>

        <!-- Step 3 -->
        <article class="flex min-w-0 flex-col justify-between rounded-3xl border border-alabaster-line bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-brand text-sm font-extrabold text-white">
                3
              </span>
              <span class="text-[11px] font-bold uppercase tracking-wider text-alabaster-muted">Instalación</span>
            </div>
            <h3 class="mt-4 text-lg font-extrabold">Instala MyMoney</h3>
            <p class="mt-2 text-xs leading-relaxed text-alabaster-muted">
              Vuelve atrás y toca <strong>Instalar</strong>. Si Google Play Protect muestra un aviso de aplicación no
              reconocida, toca <strong>Más detalles → Instalar de todas formas</strong>.
            </p>
          </div>
          <!-- Mock Play Protect Dialog -->
          <div class="mt-5 rounded-2xl border border-alabaster-line bg-alabaster-sunken p-3.5 text-[11px]">
            <div class="flex items-center gap-1.5 font-bold text-alabaster-ink">
              <AlertCircle class="h-3.5 w-3.5 shrink-0 text-coin-dark" />
              <span>Play Protect (aviso estándar)</span>
            </div>
            <p class="mt-1 text-[10px] text-alabaster-muted">Toca "Más detalles" y luego:</p>
            <div class="mt-2 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 font-bold text-emerald-brand">
              <span>Instalar de todas formas</span>
              <Check class="h-3.5 w-3.5 shrink-0" />
            </div>
          </div>
        </article>

        <!-- Step 4 -->
        <article class="flex min-w-0 flex-col justify-between rounded-3xl border border-alabaster-line bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-coin text-sm font-extrabold text-obsidian">
                4
              </span>
              <span class="text-[11px] font-bold uppercase tracking-wider text-alabaster-muted">Listo</span>
            </div>
            <h3 class="mt-4 text-lg font-extrabold">Entra con 1 clic</h3>
            <p class="mt-2 text-xs leading-relaxed text-alabaster-muted">
              Abre <strong>MyMoney</strong>, toca <strong>Continuar con Google</strong> (o usa correo y contraseña) y
              recibe automáticamente <strong>{{ RELEASE.trialDays }} días gratis</strong> con todas las funciones.
            </p>
          </div>
          <div class="mt-5 flex items-center gap-3 rounded-2xl border border-alabaster-line bg-alabaster-sunken p-3">
            <img src="/app-icon.svg" alt="" width="36" height="36" class="h-9 w-9 shrink-0 rounded-xl" />
            <div class="min-w-0">
              <p class="truncate text-xs font-extrabold text-alabaster-ink">MyMoney listo</p>
              <p class="truncate text-[10px] font-semibold text-emerald-brand">{{ RELEASE.trialDays }} días de prueba activados</p>
            </div>
          </div>
        </article>
      </div>

      <!-- Direct Download & QR Verification Box -->
      <div
        class="mt-10 grid items-center gap-7 overflow-hidden rounded-3xl border border-obsidian-border bg-obsidian p-5 text-white shadow-2xl sm:p-9 lg:grid-cols-12 lg:gap-8"
      >
        <div class="min-w-0 lg:col-span-8">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-mint/15 px-3 py-1 text-xs font-bold text-emerald-mint">
              <Github class="h-3.5 w-3.5" />
              GitHub Release oficial
            </span>
            <span class="text-xs text-white/60">Actualizado: {{ RELEASE.updatedAt }}</span>
          </div>

          <h3 class="mt-3 break-words text-xl font-extrabold sm:text-3xl">
            Descarga directa: {{ RELEASE.apkFileName }}
          </h3>

          <dl class="mt-5 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 sm:gap-4">
            <div class="min-w-0 rounded-2xl border border-white/10 bg-obsidian-surface p-3">
              <dt class="text-white/55">Versión</dt>
              <dd class="tabular mt-0.5 truncate font-extrabold text-white">v{{ RELEASE.version }}</dd>
            </div>
            <div class="min-w-0 rounded-2xl border border-white/10 bg-obsidian-surface p-3">
              <dt class="text-white/55">Tamaño</dt>
              <dd class="tabular mt-0.5 truncate font-extrabold text-emerald-mint">{{ RELEASE.sizeLabel }}</dd>
            </div>
            <div class="min-w-0 rounded-2xl border border-white/10 bg-obsidian-surface p-3">
              <dt class="text-white/55">Requisito</dt>
              <dd class="mt-0.5 truncate font-extrabold text-white">{{ RELEASE.minAndroid }}</dd>
            </div>
            <div class="min-w-0 rounded-2xl border border-white/10 bg-obsidian-surface p-3">
              <dt class="text-white/55">Paquete</dt>
              <dd class="mt-0.5 truncate font-mono font-bold text-coin">{{ RELEASE.packageId }}</dd>
            </div>
          </dl>

          <div
            v-if="RELEASE.sha256"
            class="mt-4 flex min-w-0 items-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-obsidian-surface px-3.5 py-3 text-xs sm:px-4"
          >
            <span class="shrink-0 font-bold text-white/60">SHA-256:</span>
            <code class="min-w-0 flex-1 truncate font-mono text-[11px] text-white/85">{{ RELEASE.sha256 }}</code>
            <button
              type="button"
              class="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-white/20"
              @click="copySha"
            >
              <Check v-if="copiedHash" class="h-3.5 w-3.5 text-emerald-mint" />
              <Copy v-else class="h-3.5 w-3.5" />
              <span>{{ copiedHash ? 'Copiado' : 'Copiar' }}</span>
            </button>
          </div>
          <div
            v-else
            class="mt-4 flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-white/10 bg-obsidian-surface px-4 py-3 text-xs text-white/75"
          >
            <span class="min-w-0 truncate">Origen verificado: <strong class="text-white">github.com/{{ RELEASE.githubRepo }}</strong></span>
            <a
              :href="RELEASE.releasesPageUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex shrink-0 items-center gap-1 font-bold text-emerald-mint hover:underline"
            >
              <span>Ver releases</span>
              <ExternalLink class="h-3 w-3" />
            </a>
          </div>

          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              class="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-emerald-mint px-5 py-4 text-sm font-extrabold text-obsidian shadow-lg shadow-emerald-mint/25 transition hover:brightness-110 sm:w-auto sm:px-6"
              @click="$emit('download', 'install-panel')"
            >
              <Download class="h-5 w-5 shrink-0" />
              <span>Descargar último APK ({{ RELEASE.sizeLabel }})</span>
            </button>

            <a
              :href="whatsappUrl('Hola, necesito ayuda para instalar el APK de MyMoney en mi celular Android.')"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-bold text-white transition hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle class="h-4 w-4 shrink-0 text-emerald-mint" />
              <span>Soporte por WhatsApp</span>
            </a>

            <a
              :href="RELEASE.releasesPageUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-white/70 transition hover:text-emerald-mint sm:ml-1"
            >
              <span>Ver historial en GitHub</span>
              <ExternalLink class="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <!-- Scannable QR Code for Desktop Visitors -->
        <div class="flex min-w-0 flex-col items-center rounded-3xl border border-white/10 bg-obsidian-surface p-5 text-center sm:p-6 lg:col-span-4">
          <div
            v-if="qrSvg"
            class="max-w-[184px] overflow-hidden rounded-2xl bg-white p-3 shadow-lg"
            aria-label="Código QR para descargar el último APK de MyMoney desde GitHub Releases"
            v-html="qrSvg"
          />
          <p class="mt-4 text-sm font-extrabold text-white">¿Estás en tu computadora?</p>
          <p class="mt-1 text-xs leading-relaxed text-white/65">
            Escanea este QR con la cámara de tu Android para descargar el último APK directo desde GitHub Releases.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
