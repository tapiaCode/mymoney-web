<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { Download, CheckCircle2, MessageCircle, X, ShieldCheck, ExternalLink } from 'lucide-vue-next'
import { RELEASE, whatsappUrl } from '@/config/release.js'
import { closeTopLayer, installClosedByFallback } from '@/lib/topLayer.js'

const props = defineProps({
  open: Boolean,
})
const emit = defineEmits(['close'])

const dialogRef = ref(null)
let cleanupClosedBy

function handleClose() {
  if (dialogRef.value) dialogRef.value.returnValue = ''
  emit('close')
}

function handleCancel(e) {
  e.preventDefault()
  closeTopLayer(dialogRef.value)
}

function requestClose() {
  closeTopLayer(dialogRef.value)
}

watch(
  () => props.open,
  (val) => {
    const el = dialogRef.value
    if (!el) return
    if (val && !el.open) {
      el.showModal()
    } else if (!val && el.open) {
      closeTopLayer(el)
    }
  }
)

onMounted(() => {
  if (dialogRef.value) {
    cleanupClosedBy = installClosedByFallback(dialogRef.value)
  }
})

onUnmounted(() => {
  cleanupClosedBy?.()
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="mm-dialog w-full max-w-lg rounded-3xl"
    closedby="any"
    aria-labelledby="download-dialog-title"
    @cancel="handleCancel"
    @close="handleClose"
  >
    <div class="min-w-0 rounded-3xl border border-emerald-mint/30 bg-obsidian-surface p-5 text-white shadow-2xl sm:p-7">
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 items-center gap-3">
          <img src="/app-icon.svg" alt="" width="44" height="44" class="h-11 w-11 shrink-0 rounded-2xl shadow-lg" />
          <div class="min-w-0">
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-mint">
              GitHub Release · Descarga directa
            </span>
            <h1 id="download-dialog-title" class="truncate text-lg font-extrabold text-white sm:text-xl">
              Instalando MyMoney v{{ RELEASE.version }}
            </h1>
          </div>
        </div>
        <button
          type="button"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 transition hover:bg-white/10 hover:text-white"
          aria-label="Cerrar ventana"
          @click="requestClose"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <p class="mt-4 text-sm leading-relaxed text-white/75">
        Tu navegador comenzó a descargar <strong class="text-white">{{ RELEASE.apkFileName }}</strong>
        ({{ RELEASE.sizeLabel }}) desde el último release oficial en GitHub. Si no inició automáticamente, usa el botón
        de abajo.
      </p>

      <div class="mt-5 space-y-2.5 rounded-2xl border border-white/10 bg-obsidian p-4 text-xs">
        <p class="font-extrabold uppercase tracking-wider text-coin">3 pasos rápidos en tu Android:</p>
        <p class="flex items-start gap-2 text-white/85">
          <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-mint" />
          <span>1. Si Chrome pregunta, toca <strong>"Descargar de todos modos"</strong>.</span>
        </p>
        <p class="flex items-start gap-2 text-white/85">
          <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-mint" />
          <span>2. Abre el archivo y activa <strong>"Permitir desde esta fuente"</strong>.</span>
        </p>
        <p class="flex items-start gap-2 text-white/85">
          <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-mint" />
          <span>3. Toca <strong>"Instalar"</strong> (o <em>Más detalles → Instalar de todas formas</em>).</span>
        </p>
      </div>

      <div v-if="RELEASE.sha256" class="mt-4 flex min-w-0 items-center gap-2 text-[11px] text-white/60">
        <ShieldCheck class="h-4 w-4 shrink-0 text-emerald-mint" />
        <span class="min-w-0 flex-1 truncate font-mono">SHA-256: {{ RELEASE.sha256 }}</span>
      </div>

      <div class="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <a
          :href="RELEASE.apkUrl"
          target="_blank"
          rel="noopener noreferrer"
          autofocus
          class="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-mint px-5 py-3.5 text-sm font-extrabold text-obsidian transition hover:brightness-110"
        >
          <Download class="h-4 w-4 shrink-0" />
          <span>Descargar APK de nuevo</span>
        </a>
        <a
          :href="whatsappUrl('Hola, descargué el APK de MyMoney y necesito ayuda con la instalación.')"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-bold text-white transition hover:border-white/30"
        >
          <MessageCircle class="h-4 w-4 shrink-0 text-emerald-mint" />
          <span>Ayuda WhatsApp</span>
        </a>
      </div>

      <div class="mt-3 text-center">
        <a
          :href="RELEASE.releasesPageUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-[11px] font-semibold text-white/60 hover:text-emerald-mint"
        >
          <span>Ver notas del release en GitHub</span>
          <ExternalLink class="h-3 w-3" />
        </a>
      </div>
    </div>
  </dialog>
</template>
