<script setup>
import { ref } from 'vue'
import { Pause, Play } from 'lucide-vue-next'

const paused = ref(false)

const capabilities = [
  'Cobros sin internet (cola offline)',
  'Interés plano · Diario sin domingos',
  'Mora automática % mensual o Bs/día',
  'Imputación: Mora → Interés → Capital',
  'Renovación liquidando deuda actual',
  'Recibos WhatsApp & impresora 58mm',
  'Arqueo de caja por usuario',
  'Control de rutas y GPS en vivo',
  'Exportación Excel (.xlsx) y PDF',
  'Respaldo en la nube con Google',
]
</script>

<template>
  <div class="marquee-wrap relative overflow-hidden border-y border-white/10 bg-obsidian-surface py-3.5">
    <div class="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
      <!-- WCAG 2.2.2 visible keyboard-accessible pause mechanism (label toggles without aria-pressed) -->
      <button
        type="button"
        class="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-obsidian px-2.5 py-1.5 text-[11px] font-bold text-white/80 transition hover:border-emerald-mint/40 hover:text-white"
        @click="paused = !paused"
      >
        <Play v-if="paused" class="h-3 w-3 text-emerald-mint" />
        <Pause v-else class="h-3 w-3 text-coin" />
        <span>{{ paused ? 'Reanudar' : 'Pausar' }}</span>
      </button>

      <div class="relative min-w-0 flex-1 overflow-hidden">
        <div class="marquee-track gap-6" :data-paused="paused ? 'true' : 'false'">
          <div v-for="loop in 2" :key="loop" class="flex shrink-0 items-center gap-6" :aria-hidden="loop === 2">
            <span
              v-for="item in capabilities"
              :key="`${loop}-${item}`"
              class="inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold text-white/80"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-mint" />
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
