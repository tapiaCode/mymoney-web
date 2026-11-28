<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { X, ShieldCheck } from 'lucide-vue-next'
import { RELEASE } from '@/config/release.js'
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
    class="mm-dialog w-full max-w-2xl rounded-3xl"
    closedby="any"
    aria-labelledby="privacy-dialog-title"
    @cancel="handleCancel"
    @close="handleClose"
  >
    <div class="flex max-h-[85dvh] flex-col rounded-3xl border border-white/15 bg-obsidian-surface text-white shadow-2xl">
      <div class="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
        <div class="flex items-center gap-2.5">
          <ShieldCheck class="h-5 w-5 text-emerald-mint" />
          <h1 id="privacy-dialog-title" class="text-lg font-extrabold">
            Política de Privacidad — MyMoney Bolivia
          </h1>
        </div>
        <button
          type="button"
          autofocus
          class="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 transition hover:bg-white/10 hover:text-white"
          aria-label="Cerrar política de privacidad"
          @click="requestClose"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="space-y-4 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-white/75">
        <p class="text-xs text-white/55">
          Última actualización: 28 de Noviembre de 2026 · Desarrollado por {{ RELEASE.developerName }} ({{ RELEASE.city }})
        </p>

        <section class="space-y-1.5">
          <h2 class="font-bold text-white">1. Información que recopilamos</h2>
          <p>
            <strong>Autenticación de Google:</strong> al iniciar sesión con Google, únicamente recopilamos su correo
            electrónico, nombre y fotografía pública de perfil para autenticar su cuenta y vincular su negocio.
          </p>
          <p>
            <strong>Gestión de cartera:</strong> datos ingresados voluntariamente por usted (clientes, préstamos, cuotas,
            fechas y cobros).
          </p>
          <p>
            <strong>Ubicación GPS (opcional):</strong> se registra la ubicación al asentar un cobro. La cuenta de un
            cobrador comparte ubicación con el dueño cada 2 minutos solo mientras la app está abierta y con aviso visible
            en pantalla. El historial GPS se elimina automáticamente a los 30 días.
          </p>
        </section>

        <section class="space-y-1.5">
          <h2 class="font-bold text-white">2. Uso de la información</h2>
          <p>
            La información se usa exclusivamente para operar el control de préstamos, cobranzas, arqueo de caja y respaldo en
            la nube. Bajo ninguna circunstancia vendemos, alquilamos ni compartimos sus datos con terceros con fines
            publicitarios.
          </p>
        </section>

        <section class="space-y-1.5">
          <h2 class="font-bold text-white">3. Seguridad y operación offline</h2>
          <p>
            Todas las comunicaciones usan cifrado TLS/HTTPS. Los cobros registrados sin internet se almacenan localmente en
            el teléfono hasta que se restablece la conexión.
          </p>
        </section>

        <section class="space-y-1.5">
          <h2 class="font-bold text-white">4. Derechos y contacto</h2>
          <p>
            Puede exportar su copia de seguridad en JSON en cualquier momento o solicitar la eliminación total de su cuenta
            escribiendo a <strong class="text-emerald-mint">{{ RELEASE.email }}</strong> o al WhatsApp
            <strong class="text-emerald-mint">{{ RELEASE.whatsappDisplay }}</strong>.
          </p>
        </section>
      </div>

      <div class="border-t border-white/10 px-6 py-4 text-right">
        <button
          type="button"
          class="rounded-xl bg-emerald-mint px-5 py-2.5 text-xs font-extrabold text-obsidian transition hover:brightness-110"
          @click="requestClose"
        >
          Entendido
        </button>
      </div>
    </div>
  </dialog>
</template>
