<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Download } from 'lucide-vue-next'
import { RELEASE } from '@/config/release.js'

defineEmits(['download'])

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 420
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-obsidian/95 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden safe-bottom"
    :class="visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'"
  >
    <div class="flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 min-w-0">
        <img src="/app-icon.svg" alt="" width="34" height="34" class="h-8 w-8 shrink-0 rounded-lg" />
        <div class="min-w-0">
          <p class="truncate text-xs font-extrabold text-white">MyMoney v{{ RELEASE.version }}</p>
          <p class="truncate text-[10px] text-emerald-mint">{{ RELEASE.trialDays }} días gratis · {{ RELEASE.sizeLabel }}</p>
        </div>
      </div>
      <button
        type="button"
        class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-mint px-4 py-2.5 text-xs font-extrabold text-obsidian shadow-lg shadow-emerald-mint/20"
        @click="$emit('download', 'sticky-mobile')"
      >
        <Download class="h-4 w-4" />
        <span>Descargar APK</span>
      </button>
    </div>
  </div>
</template>
