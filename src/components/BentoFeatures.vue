<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Calculator,
  WifiOff,
  Route,
  Users,
  Wallet,
  FileSpreadsheet,
  Moon,
  ShieldCheck,
  RefreshCw,
} from 'lucide-vue-next'

gsap.registerPlugin(ScrollTrigger)

const gridRef = ref(null)
let ctx

function onCardMove(e) {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  card.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.bento-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.value,
          start: 'top 80%',
          once: true,
        },
      })
    })
  }, gridRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section id="funciones" class="bg-alabaster py-20 text-alabaster-ink sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-brand"
        >
          Todo en una sola app
        </span>
        <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Diseñada para cada operación del prestamista
        </h2>
        <p class="mt-3 text-base text-alabaster-muted">
          Sin módulos innecesarios ni menús confusos. Cada función responde a lo que pasa en la calle y en la caja.
        </p>
      </div>

      <div ref="gridRef" class="mt-12 grid gap-4 md:grid-cols-6">
        <!-- Wide Card 1 -->
        <article
          class="bento-card group relative min-w-0 overflow-hidden rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-xl sm:p-7 md:col-span-3"
          @pointermove="onCardMove"
        >
          <div
            class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style="background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(11,93,75,0.08), transparent 60%)"
            aria-hidden="true"
          />
          <div class="relative">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-brand">
              <Calculator class="h-6 w-6" />
            </div>
            <h3 class="mt-5 text-xl font-extrabold">Motor de préstamos sin errores</h3>
            <p class="mt-2 text-sm leading-relaxed text-alabaster-muted">
              Interés plano (<code class="font-mono text-xs text-emerald-brand">capital × (1 + tasa%)</code>) repartido
              en cuotas iguales; el residuo de centavos pasa a la última cuota. Modalidades diario (con opción sin domingos),
              semanal, quincenal y mensual.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span class="rounded-full bg-alabaster-sunken px-3 py-1 text-xs font-bold text-alabaster-ink">
                Mora % mensual o Bs/día
              </span>
              <span class="rounded-full bg-alabaster-sunken px-3 py-1 text-xs font-bold text-alabaster-ink">
                Orden: Mora → Interés → Capital
              </span>
            </div>
          </div>
        </article>

        <!-- Wide Card 2 -->
        <article
          class="bento-card group relative min-w-0 overflow-hidden rounded-3xl border border-obsidian-border bg-obsidian p-6 text-white shadow-xl sm:p-7 md:col-span-3"
          @pointermove="onCardMove"
        >
          <div
            class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style="background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(52,211,153,0.14), transparent 60%)"
            aria-hidden="true"
          />
          <div class="relative">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-coin/15 text-coin">
              <WifiOff class="h-6 w-6" />
            </div>
            <h3 class="mt-5 text-xl font-extrabold">Cola offline con identificador único</h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">
              Cobra en mercados cerrados, galerías o provincias sin señal. Cada cobro se guarda en el teléfono con un
              identificador único para que, al volver el internet, se sincronice una sola vez y nunca se duplique.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-emerald-mint">
                Sincronización automática
              </span>
              <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-coin">
                Ticket temporal al instante
              </span>
            </div>
          </div>
        </article>

        <!-- Small Card 3 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-brand">
            <RefreshCw class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Renovaciones inteligentes</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            Cuando un cliente renueva, el nuevo capital liquida automáticamente saldo y mora actual y te muestra el
            efectivo exacto a entregar.
          </p>
        </article>

        <!-- Small Card 4 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-coin-soft text-coin-dark">
            <Route class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Orden de visita en ruta</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            Organiza tus clientes en el orden exacto en que recorres tu zona. La hoja diaria de cobros sigue ese mismo
            recorrido.
          </p>
        </article>

        <!-- Small Card 5 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-brand">
            <Wallet class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Caja y arqueo por persona</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            Base + cobros en efectivo − préstamos entregados − gastos = efectivo esperado. Controla sobrantes o faltantes
            en cada cierre.
          </p>
        </article>

        <!-- Small Card 6 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-brand">
            <Users class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Roles Dueño y Cobrador</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            El dueño supervisa todo el negocio (incluso varios negocios desde una cuenta). Cada cobrador solo ve su ruta
            y sus clientes.
          </p>
        </article>

        <!-- Small Card 7 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-coin-soft text-coin-dark">
            <FileSpreadsheet class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Excel (.xlsx) y PDF</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            Exporta tu cartera completa, antigüedad de mora, ganancia cobrada y rendimiento por cobrador en segundos.
          </p>
        </article>

        <!-- Small Card 8 -->
        <article
          class="bento-card rounded-3xl border border-alabaster-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
        >
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-brand">
            <Moon class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-extrabold">Modo claro/oscuro y respaldo JSON</h3>
          <p class="mt-1.5 text-sm text-alabaster-muted">
            Cómodo bajo el sol de mediodía o en cierres nocturnos. Además puedes descargar copia de seguridad en JSON en
            cualquier momento.
          </p>
        </article>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-brand/20 bg-emerald-soft/60 px-6 py-5 sm:flex-row"
      >
        <div class="flex items-center gap-3">
          <ShieldCheck class="h-6 w-6 shrink-0 text-emerald-brand" />
          <p class="text-sm font-semibold text-alabaster-ink">
            ¿Usas un teléfono Android sin servicios de Google? También puedes ingresar con correo y contraseña.
          </p>
        </div>
        <a
          href="#instalar"
          class="shrink-0 rounded-xl bg-emerald-brand px-4 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
        >
          Ir a instalar APK
        </a>
      </div>
    </div>
  </section>
</template>
