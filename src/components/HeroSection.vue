<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import {
  Download,
  BookOpen,
  WifiOff,
  Receipt,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Printer,
} from 'lucide-vue-next'
import { RELEASE } from '@/config/release.js'
import InteractivePhone from './InteractivePhone.vue'

defineEmits(['download'])
const heroRef = ref(null)
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
      gsap.from('.hero-device', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        delay: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    })
  }, heroRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="inicio"
    ref="heroRef"
    class="relative overflow-hidden bg-obsidian pb-20 pt-10 sm:pb-28 sm:pt-16"
  >
    <!-- Layered Emerald & Gold Ambient Mesh -->
    <div
      class="pointer-events-none absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-emerald-brand/35 blur-[130px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute right-0 top-20 h-[440px] w-[440px] rounded-full bg-coin/15 blur-[140px]"
      aria-hidden="true"
    />
    <div class="pointer-events-none absolute inset-0 bg-grid-emerald opacity-60" aria-hidden="true" />

    <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
      <!-- Left Copy Column -->
      <div class="min-w-0 lg:col-span-7">
        <div
          class="hero-stagger inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-emerald-mint/25 bg-emerald-mint/10 px-3.5 py-1.5 text-xs font-bold text-emerald-mint sm:rounded-full"
        >
          <span class="inline-flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-emerald-mint animate-pulse-soft" />
            <span>Release v{{ RELEASE.version }}</span>
          </span>
          <span class="text-white/40">•</span>
          <span class="text-white/90">{{ RELEASE.minAndroid }}</span>
          <span class="hidden text-white/40 sm:inline">•</span>
          <span class="text-coin">{{ RELEASE.trialDays }} días gratis · Bs. {{ RELEASE.priceMonthlyBs }}/mes</span>
        </div>

        <h1
          class="hero-stagger mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]"
        >
          Tu cartera de préstamos y cobros,
          <span class="bg-gradient-to-r from-emerald-mint via-emerald-mint to-coin bg-clip-text text-transparent">
            bajo control total.
          </span>
        </h1>

        <p class="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          Creada en <strong class="font-semibold text-white">Santa Cruz de la Sierra</strong> para prestamistas y rutas
          de cobranza diaria en toda Bolivia. Cobra incluso
          <strong class="font-semibold text-white">sin conexión a internet</strong>, imprime recibos en
          <strong class="font-semibold text-white">58mm o WhatsApp</strong>, cuadra tu caja al centavo y supervisa a tus
          cobradores desde el celular.
        </p>

        <!-- Primary CTAs -->
        <div class="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            class="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-mint px-6 py-4 text-base font-extrabold text-obsidian shadow-[0_18px_45px_-12px_rgba(52,211,153,0.55)] transition hover:brightness-110 active:scale-[0.98] sm:w-auto"
            @click="$emit('download', 'hero')"
          >
            <Download class="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
            <span>Descargar último APK</span>
            <span class="rounded-lg bg-obsidian/15 px-2 py-0.5 text-xs font-bold">{{ RELEASE.sizeLabel }}</span>
          </button>

          <a
            href="#instalar"
            class="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            <BookOpen class="h-4 w-4 text-coin" />
            <span>Cómo instalar (2 min)</span>
          </a>
        </div>

        <p class="hero-stagger mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
          <ShieldCheck class="h-4 w-4 shrink-0 text-emerald-mint" />
          <span>
            Release oficial en GitHub · Paquete
            <code class="font-mono text-white/85">{{ RELEASE.packageId }}</code> · Hecha en Santa Cruz por
            <a
              :href="RELEASE.developerGithub"
              target="_blank"
              rel="noopener noreferrer"
              class="font-bold text-emerald-mint hover:underline"
            >
              {{ RELEASE.developerName }}
            </a>
          </span>
        </p>

        <!-- 4 Trust Chips -->
        <div class="hero-stagger mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div class="rounded-2xl border border-white/10 bg-obsidian-surface/90 p-3.5">
            <WifiOff class="h-4 w-4 text-coin" />
            <p class="mt-2 text-xs font-bold text-white">Cobros Offline</p>
            <p class="mt-0.5 text-[11px] text-white/55">Cola anti-duplicados</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-obsidian-surface/90 p-3.5">
            <Receipt class="h-4 w-4 text-emerald-mint" />
            <p class="mt-2 text-xs font-bold text-white">Tickets 58mm</p>
            <p class="mt-0.5 text-[11px] text-white/55">WhatsApp e impresora</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-obsidian-surface/90 p-3.5">
            <Calculator class="h-4 w-4 text-emerald-mint" />
            <p class="mt-2 text-xs font-bold text-white">Arqueo Diario</p>
            <p class="mt-0.5 text-[11px] text-white/55">Base, gastos y cierre</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-obsidian-surface/90 p-3.5">
            <ShieldCheck class="h-4 w-4 text-coin" />
            <p class="mt-2 text-xs font-bold text-white">Nube Segura</p>
            <p class="mt-0.5 text-[11px] text-white/55">Sincroniza en 3 seg</p>
          </div>
        </div>
      </div>

      <!-- Right Interactive Device Column -->
      <div class="hero-device relative min-w-0 lg:col-span-5">
        <InteractivePhone />

        <!-- Live Capability Pills beneath phone (never obscures screen) -->
        <div class="mx-auto mt-4 grid max-w-[348px] grid-cols-2 gap-2.5">
          <div class="flex items-center gap-2 rounded-2xl border border-emerald-mint/20 bg-obsidian-elevated/90 px-3 py-2 shadow-lg">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-coin/15 text-coin">
              <WifiOff class="h-3.5 w-3.5" />
            </span>
            <div class="min-w-0">
              <p class="truncate text-[11px] font-bold text-white">Guardado sin señal</p>
              <p class="truncate text-[10px] text-white/60">Cero duplicados</p>
            </div>
          </div>

          <div class="flex items-center gap-2 rounded-2xl border border-white/10 bg-obsidian-elevated/90 px-3 py-2 shadow-lg">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-mint/15 text-emerald-mint">
              <Printer class="h-3.5 w-3.5" />
            </span>
            <div class="min-w-0">
              <p class="truncate text-[11px] font-bold text-white">Recibo N° 00418</p>
              <p class="flex items-center gap-1 truncate text-[10px] text-emerald-mint">
                <CheckCircle2 class="h-2.5 w-2.5 shrink-0" /> WhatsApp / 58mm
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
