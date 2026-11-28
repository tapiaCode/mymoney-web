<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldAlert, WifiOff, Printer, Cloud } from 'lucide-vue-next'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.story-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 78%',
          once: true,
        },
      })
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section ref="sectionRef" class="bg-alabaster py-20 text-alabaster-ink sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <!-- Editorial Photos Collage -->
        <div class="story-reveal grid min-w-0 gap-5 sm:grid-cols-12 lg:col-span-6">
          <figure class="relative overflow-hidden rounded-3xl border border-alabaster-line bg-white shadow-xl sm:col-span-12">
            <img
              src="/images/editorial-street-collector.png"
              alt="Cobrador en ruta comercial en Bolivia usando MyMoney en su celular Android"
              width="1200"
              height="750"
              fetchpriority="high"
              class="aspect-[16/10] w-full object-cover"
            />
            <figcaption
              class="flex flex-wrap items-center justify-between gap-2 border-t border-alabaster-line bg-white px-5 py-3.5 text-xs"
            >
              <span class="font-bold text-alabaster-ink">Nacida en Santa Cruz para todo Bolivia</span>
              <span class="rounded-full bg-emerald-soft px-2.5 py-0.5 font-bold text-emerald-brand">
                Santa Cruz · La Paz · Cochabamba
              </span>
            </figcaption>
          </figure>

          <figure class="relative overflow-hidden rounded-3xl border border-alabaster-line bg-white shadow-lg sm:col-span-7">
            <img
              src="/images/editorial-thermal-receipt.png"
              alt="Impresora térmica Bluetooth de 58mm junto a teléfono Android con MyMoney"
              width="1200"
              height="750"
              loading="lazy"
              class="h-full min-h-[220px] w-full object-cover"
            />
          </figure>

          <div
            class="flex flex-col justify-between rounded-3xl bg-obsidian p-6 text-white shadow-xl sm:col-span-5"
          >
            <div>
              <span class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-mint/15 text-emerald-mint">
                <Printer class="h-5 w-5" />
              </span>
              <p class="mt-4 text-2xl font-extrabold tabular text-coin">58 mm</p>
              <p class="mt-1 text-sm font-bold">Ticket térmico o WhatsApp</p>
            </div>
            <p class="mt-4 text-xs leading-relaxed text-white/70">
              Entrega comprobante numerado al instante con desglose de mora, interés, capital y saldo.
            </p>
          </div>
        </div>

        <!-- Editorial Narrative -->
        <div class="story-reveal min-w-0 lg:col-span-6 lg:pl-6">
          <span
            class="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-brand"
          >
            Adiós libreta de papel
          </span>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-alabaster-ink sm:text-4xl">
            Si se pierde el cuaderno o te roban el celular, tu cartera sigue intacta.
          </h2>
          <p class="mt-4 text-base leading-relaxed text-alabaster-muted">
            Las hojas de cálculo y libretas fallan cuando manejas decenas de clientes, renovaciones a mitad de camino y
            cobradores en la calle. MyMoney automatiza cada cálculo y resguarda cada centavo en la nube.
          </p>

          <div class="mt-8 space-y-4">
            <div class="flex gap-4 rounded-2xl border border-alabaster-line bg-white p-4 shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                <Cloud class="h-5 w-5" />
              </div>
              <div>
                <h3 class="font-bold text-alabaster-ink">Recupera tu negocio en 3 segundos</h3>
                <p class="mt-0.5 text-sm text-alabaster-muted">
                  Inicias sesión con tu cuenta de Google en otro teléfono y descargas toda tu lista de clientes, saldos y
                  movimientos al instante.
                </p>
              </div>
            </div>

            <div class="flex gap-4 rounded-2xl border border-alabaster-line bg-white p-4 shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coin-soft text-coin-dark">
                <WifiOff class="h-5 w-5" />
              </div>
              <div>
                <h3 class="font-bold text-alabaster-ink">Cero cobros perdidos ni duplicados sin señal</h3>
                <p class="mt-0.5 text-sm text-alabaster-muted">
                  En mercados o zonas sin cobertura, el cobro se guarda localmente con un identificador único y se sincroniza
                  automáticamente cuando vuelve el internet.
                </p>
              </div>
            </div>

            <div class="flex gap-4 rounded-2xl border border-alabaster-line bg-white p-4 shadow-sm">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                <ShieldAlert class="h-5 w-5" />
              </div>
              <div>
                <h3 class="font-bold text-alabaster-ink">Anulaciones con motivo y auditoría del dueño</h3>
                <p class="mt-0.5 text-sm text-alabaster-muted">
                  Solo el dueño puede anular un cobro mal digitado; el registro permanece en el historial con su motivo y el
                  préstamo se recalcula sin errores.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
