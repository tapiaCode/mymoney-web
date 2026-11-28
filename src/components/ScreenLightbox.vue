<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { X, CheckCircle2, Download } from 'lucide-vue-next'
import { closeTopLayer, installClosedByFallback } from '@/lib/topLayer.js'

const props = defineProps({
  screen: Object,
})
const emit = defineEmits(['close', 'download'])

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
  () => props.screen,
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
    class="mm-dialog w-full max-w-xl rounded-3xl"
    closedby="any"
    aria-labelledby="screen-lightbox-title"
    @cancel="handleCancel"
    @close="handleClose"
  >
    <div
      v-if="screen"
      class="rounded-3xl border border-emerald-mint/30 bg-obsidian-surface p-6 text-white shadow-2xl sm:p-7"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="rounded-full bg-emerald-mint/15 px-3 py-1 text-[11px] font-bold text-emerald-mint">
            {{ screen.badge }}
          </span>
          <h1 id="screen-lightbox-title" class="mt-2.5 text-2xl font-extrabold text-white">
            {{ screen.title }}
          </h1>
          <p class="mt-1 text-sm text-white/70">{{ screen.subtitle }}</p>
        </div>
        <button
          type="button"
          autofocus
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 transition hover:bg-white/10 hover:text-white"
          aria-label="Cerrar vista ampliada"
          @click="requestClose"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Enlarged UI Card -->
      <div class="mt-5 rounded-2xl border border-white/10 bg-[#F4F6F5] p-4 text-[#0F1C18]">
        <div class="grid grid-cols-3 gap-2">
          <div
            v-for="st in screen.stats"
            :key="st.label"
            class="rounded-xl border border-[#DAE1DE] bg-white p-2.5"
          >
            <p class="text-[10px] font-semibold uppercase text-[#586862]">{{ st.label }}</p>
            <p class="tabular mt-0.5 text-sm font-extrabold text-[#0B5D4B]">{{ st.value }}</p>
          </div>
        </div>

        <div class="mt-3 space-y-2">
          <div
            v-for="row in screen.rows"
            :key="row.name"
            class="flex items-center justify-between gap-3 rounded-xl border border-[#DAE1DE] bg-white px-3.5 py-2.5"
          >
            <div class="min-w-0">
              <p class="truncate text-xs font-extrabold text-[#0F1C18]">{{ row.name }}</p>
              <p class="truncate text-[11px] text-[#586862]">{{ row.meta }}</p>
            </div>
            <div class="shrink-0 text-right">
              <p class="tabular text-xs font-extrabold text-[#0F1C18]">{{ row.amount }}</p>
              <span
                class="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold"
                :class="{
                  'bg-[#DCF5E4] text-[#15803D]': row.tone === 'good',
                  'bg-[#FDE2E2] text-[#B91C1C]': row.tone === 'bad',
                  'bg-[#FCF1D6] text-[#C48412]': row.tone === 'coin',
                  'bg-[#ECF1EF] text-[#586862]': row.tone === 'neutral',
                }"
              >
                {{ row.tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ul class="mt-5 space-y-2 text-sm text-white/85">
        <li v-for="d in screen.details" :key="d" class="flex items-start gap-2.5">
          <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-mint" />
          <span>{{ d }}</span>
        </li>
      </ul>

      <div class="mt-6 flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          class="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
          @click="requestClose"
        >
          Cerrar
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-xl bg-emerald-mint px-5 py-2.5 text-xs font-extrabold text-obsidian transition hover:brightness-110"
          @click="() => { requestClose(); emit('download', 'lightbox') }"
        >
          <Download class="h-4 w-4" />
          <span>Descargar APK</span>
        </button>
      </div>
    </div>
  </dialog>
</template>
