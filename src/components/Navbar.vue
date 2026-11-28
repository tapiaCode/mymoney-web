<script setup>
import { ref } from 'vue'
import { Download, Menu, X, ShieldCheck } from 'lucide-vue-next'
import { RELEASE } from '@/config/release.js'

defineEmits(['download'])
const mobileOpen = ref(false)

const links = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#pantallas', label: 'Pantallas' },
  { href: '#simulador', label: 'Simulador' },
  { href: '#instalar', label: 'Instalar APK' },
  { href: '#planes', label: 'Planes' },
  { href: '#preguntas', label: 'FAQ' },
]

function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#inicio" class="group flex items-center gap-3">
        <img
          src="/app-icon.svg"
          alt="MyMoney"
          width="36"
          height="36"
          class="h-9 w-9 rounded-xl shadow-lg shadow-emerald-brand/30 transition-transform duration-300 group-hover:scale-105"
        />
        <div class="leading-tight">
          <div class="flex items-center gap-1.5">
            <span class="text-base font-extrabold tracking-tight text-white">MyMoney</span>
            <span
              class="rounded-md border border-emerald-mint/30 bg-emerald-mint/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-mint"
            >
              BO
            </span>
          </div>
          <p class="text-[11px] font-medium text-white/60">APK Oficial v{{ RELEASE.version }}</p>
        </div>
      </a>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="rounded-lg px-3 py-2 text-sm font-semibold text-white/75 transition-colors hover:bg-white/5 hover:text-white"
        >
          {{ l.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2.5">
        <span
          class="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/75 sm:inline-flex"
        >
          <ShieldCheck class="h-3.5 w-3.5 text-emerald-mint" />
          {{ RELEASE.sizeLabel }} · Android
        </span>

        <button
          type="button"
          class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-mint px-3 py-2 text-xs font-extrabold text-obsidian shadow-lg shadow-emerald-mint/20 transition hover:brightness-110 active:scale-[0.98] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          @click="$emit('download', 'navbar')"
        >
          <Download class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span class="sm:hidden">Descargar</span>
          <span class="hidden sm:inline">Descargar APK</span>
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          :aria-expanded="mobileOpen"
          aria-label="Abrir menú"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      class="border-t border-white/10 bg-obsidian-surface px-4 py-4 lg:hidden"
    >
      <nav class="flex flex-col gap-1" aria-label="Menú móvil">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="rounded-xl px-3 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/5 hover:text-white"
          @click="closeMobile"
        >
          {{ l.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
