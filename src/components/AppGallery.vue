<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight, Maximize2, CheckCircle2, MapPin, AlertTriangle, Wallet, FileSpreadsheet } from 'lucide-vue-next'

const emit = defineEmits(['inspect'])
const stripRef = ref(null)
let observer

const screens = [
  {
    id: 'cobros',
    badge: 'Ruta diaria',
    title: 'Hoja de Cobros de Hoy',
    subtitle: 'Clientes ordenados por tu recorrido físico, con meta del día y cobro en 2 toques.',
    accent: 'emerald',
    stats: [
      { label: 'Meta del día', value: 'Bs. 2.500' },
      { label: 'Cobrado', value: 'Bs. 1.840' },
      { label: 'Pendientes', value: '4' },
    ],
    rows: [
      { name: 'Carlos Mamani', meta: 'Av. Grigotá · La Ramada', amount: 'Bs. 100', tag: '2d atraso', tone: 'bad' },
      { name: 'María Elena Flores', meta: 'Mercado Mutualista', amount: 'Bs. 90', tag: 'Cobrado', tone: 'good' },
      { name: 'Juan Carlos Condori', meta: 'Plan 3000 · Puesto 18', amount: 'Bs. 150', tag: 'Al día', tone: 'neutral' },
    ],
    details: [
      'Reordena la visita de tus clientes según las calles de tu ruta.',
      'Búsqueda instantánea por nombre, alias, dirección o celular.',
      'Llama directo al cliente o envía su ticket por WhatsApp al terminar.',
    ],
  },
  {
    id: 'prestamos',
    badge: 'Motor exacto',
    title: 'Préstamos, Mora y Renovación',
    subtitle: 'Interés plano configurable, cuotas diarias sin domingos y renovación liquidando deuda.',
    accent: 'coin',
    stats: [
      { label: 'Activos', value: '28' },
      { label: 'Por cobrar', value: 'Bs. 42.600' },
      { label: 'En mora', value: '3' },
    ],
    rows: [
      { name: 'PREST-041 · Don Carlos', meta: 'Diario · 24 cuotas × Bs. 100', amount: 'Bs. 2.400', tag: '12/24', tone: 'good' },
      { name: 'PREST-042 · Tienda Sol', meta: 'Semanal · 12 cuotas × Bs. 250', amount: 'Bs. 3.000', tag: '4/12', tone: 'neutral' },
      { name: 'PREST-043 · Taller Norte', meta: 'Mensual · Mora Bs. 15/día', amount: 'Bs. 4.500', tag: 'Renovable', tone: 'coin' },
    ],
    details: [
      'Cada abono se imputa automáticamente: Mora → Interés → Capital.',
      'Al renovar un préstamo, descuenta el saldo pendiente y muestra el efectivo neto a entregar.',
      'Cálculo de mora en % mensual prorrateado por día o Bs fijos diarios.',
    ],
  },
  {
    id: 'recibos',
    badge: 'Comprobantes',
    title: 'Tickets WhatsApp y 58mm',
    subtitle: 'Comprobante profesional con número correlativo, desglose y mensaje personalizado.',
    accent: 'emerald',
    stats: [
      { label: 'Recibo N°', value: '00418' },
      { label: 'Método', value: 'Efectivo / QR' },
      { label: 'Ancho', value: '58 mm' },
    ],
    rows: [
      { name: 'Pago recibido', meta: 'Mora Bs. 18 + Interés Bs. 20 + Cap Bs. 80', amount: 'Bs. 118', tag: 'Impreso', tone: 'good' },
      { name: 'Saldo restante', meta: '11 cuotas pendientes de 24', amount: 'Bs. 1.100', tag: 'Verificado', tone: 'neutral' },
      { name: 'Envío directo', meta: 'Mensaje formateado listo para WhatsApp', amount: '1 clic', tag: 'WhatsApp', tone: 'good' },
    ],
    details: [
      'Compatible con impresoras térmicas Bluetooth portátiles de 58mm.',
      'Personaliza el pie de recibo desde Ajustes con el nombre y reglas de tu negocio.',
      'Incluso sin señal emite un comprobante temporal de cobro pendiente.',
    ],
  },
  {
    id: 'caja',
    badge: 'Arqueo exacto',
    title: 'Caja y Control de Gastos',
    subtitle: 'Apertura con base inicial, registro de gastos y cierre comparando efectivo contado.',
    accent: 'emerald',
    stats: [
      { label: 'Base inicial', value: 'Bs. 4.500' },
      { label: 'Esperado', value: 'Bs. 4.850' },
      { label: 'Diferencia', value: 'Cuadra Bs. 0' },
    ],
    rows: [
      { name: 'Cobrado en efectivo', meta: '18 cobros del turno', amount: '+ Bs. 1.920', tag: 'Efectivo', tone: 'good' },
      { name: 'Préstamos entregados', meta: '2 desembolsos nuevos', amount: '- Bs. 1.500', tag: 'Salida', tone: 'bad' },
      { name: 'Gastos de ruta', meta: 'Combustible y papelería', amount: '- Bs. 70', tag: 'Registrado', tone: 'neutral' },
    ],
    details: [
      'Separa automáticamente el efectivo en mano de los cobros recibidos por QR o transferencia.',
      'Calcula sobrante o faltante en vivo antes de confirmar el cierre de caja.',
      'Historial auditable de cierres por fecha y por cobrador.',
    ],
  },
  {
    id: 'equipo',
    badge: 'Supervisión',
    title: 'Equipo, Metas y GPS en Ruta',
    subtitle: 'Invita cobradores con su correo de Google, asigna rutas y sigue su avance diario.',
    accent: 'coin',
    stats: [
      { label: 'Rutas activas', value: '3 zonas' },
      { label: 'Cobradores', value: 'Hasta 5' },
      { label: 'Historial GPS', value: '30 días' },
    ],
    rows: [
      { name: 'Rodrigo Quispe', meta: 'Ruta 1 La Ramada · Meta Bs. 1.800', amount: '82%', tag: 'En mapa', tone: 'good' },
      { name: 'Mateo Vargas', meta: 'Ruta 2 Plan 3000 · Meta Bs. 2.000', amount: '97%', tag: 'En mapa', tone: 'good' },
      { name: 'Lucía Mamani', meta: 'Ruta 3 Mercado Mutualista', amount: 'Invitada', tag: 'Pendiente', tone: 'coin' },
    ],
    details: [
      'Cada cobrador ve únicamente los clientes de su ruta asignada.',
      'El GPS comparte ubicación solo mientras la app está abierta, con aviso transparente.',
      'Suspende o revoca el acceso de un cobrador en 1 toque cuando lo necesites.',
    ],
  },
  {
    id: 'reportes',
    badge: 'Gerencia',
    title: 'Reportes, Mora y Exportación',
    subtitle: 'Flujo neto de caja, envejecimiento de mora y descarga directa en Excel y PDF.',
    accent: 'emerald',
    stats: [
      { label: 'Índice de mora', value: '4.2%' },
      { label: 'Ganancia 7d', value: 'Bs. 3.420' },
      { label: 'Exportar', value: 'XLSX / PDF' },
    ],
    rows: [
      { name: 'Cartera al día', meta: '25 préstamos sin atraso', amount: '89%', tag: 'Saludable', tone: 'good' },
      { name: 'Atraso 1–7 días', meta: '2 clientes en seguimiento', amount: '7%', tag: 'Atención', tone: 'coin' },
      { name: 'Atraso +30 días', meta: '1 cliente con mora acumulada', amount: '4%', tag: 'Alerta', tone: 'bad' },
    ],
    details: [
      'Filtra por Hoy, 7 días, Este mes, rango personalizado o por ruta específica.',
      'Tabla comparativa de rendimiento por cobrador (cobrado, entregado y gastos).',
      'Genera reportes Excel (.xlsx) y PDF profesionales listos para compartir.',
    ],
  },
]

function scrollStrip(dir) {
  if (!stripRef.value) return
  stripRef.value.scrollBy({ left: dir * 340, behavior: 'smooth' })
}

onMounted(() => {
  // Fallback for browsers without CSS scroll-driven view() timeline
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
    stripRef.value
  ) {
    const cards = stripRef.value.querySelectorAll('.gallery-card')
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const ratio = Math.max(0.75, Math.min(1, 0.75 + entry.intersectionRatio * 0.25))
          entry.target.style.transform = `scale(${ratio})`
          entry.target.style.opacity = String(0.6 + entry.intersectionRatio * 0.4)
        }
      },
      { root: stripRef.value, threshold: [0, 0.25, 0.5, 0.75, 1] }
    )
    cards.forEach((c) => observer.observe(c))
  }
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <section id="pantallas" class="relative bg-obsidian py-20 text-white sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-emerald-mint/25 bg-emerald-mint/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-mint"
          >
            Galería de la app
          </span>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Explora cada pantalla antes de descargar
          </h2>
          <p class="mt-3 text-base text-white/70">
            Toca cualquier tarjeta para ver el detalle completo de cómo funciona cada módulo dentro de MyMoney Android.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-obsidian-surface text-white transition hover:border-emerald-mint/40 hover:bg-obsidian-elevated"
            aria-label="Desplazar galería a la izquierda"
            @click="scrollStrip(-1)"
          >
            <ChevronLeft class="h-5 w-5" />
          </button>
          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-obsidian-surface text-white transition hover:border-emerald-mint/40 hover:bg-obsidian-elevated"
            aria-label="Desplazar galería a la derecha"
            @click="scrollStrip(1)"
          >
            <ChevronRight class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Horizontal Snap-Scroll Gallery -->
      <div
        ref="stripRef"
        class="gallery-strip hide-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        tabindex="0"
        aria-label="Carrusel de pantallas de MyMoney"
      >
        <article
          v-for="s in screens"
          :key="s.id"
          class="gallery-card group w-[305px] shrink-0 snap-start rounded-3xl border border-white/10 bg-obsidian-surface p-5 transition-colors hover:border-emerald-mint/40 sm:w-[340px]"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="rounded-full px-2.5 py-1 text-[11px] font-bold"
              :class="
                s.accent === 'coin'
                  ? 'bg-coin/15 text-coin'
                  : 'bg-emerald-mint/15 text-emerald-mint'
              "
            >
              {{ s.badge }}
            </span>
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white/80 transition hover:border-emerald-mint/40 hover:text-white"
              @click="emit('inspect', s)"
            >
              <Maximize2 class="h-3 w-3" />
              Ampliar
            </button>
          </div>

          <h3 class="mt-4 text-lg font-extrabold text-white">{{ s.title }}</h3>
          <p class="mt-1 text-xs leading-relaxed text-white/65">{{ s.subtitle }}</p>

          <!-- Embedded high-fidelity miniature screen card -->
          <div
            class="mt-4 cursor-pointer rounded-2xl border border-white/10 bg-[#F4F6F5] p-3 text-[#0F1C18] shadow-inner transition-transform duration-300 group-hover:-translate-y-0.5"
            @click="emit('inspect', s)"
          >
            <div class="grid grid-cols-3 gap-1.5">
              <div
                v-for="st in s.stats"
                :key="st.label"
                class="rounded-xl border border-[#DAE1DE] bg-white p-2"
              >
                <p class="truncate text-[9px] font-semibold uppercase text-[#586862]">{{ st.label }}</p>
                <p class="tabular truncate text-[11px] font-extrabold text-[#0B5D4B]">{{ st.value }}</p>
              </div>
            </div>

            <div class="mt-2.5 space-y-1.5">
              <div
                v-for="row in s.rows"
                :key="row.name"
                class="flex items-center justify-between gap-2 rounded-xl border border-[#DAE1DE] bg-white px-2.5 py-2"
              >
                <div class="min-w-0">
                  <p class="truncate text-[11px] font-bold text-[#0F1C18]">{{ row.name }}</p>
                  <p class="truncate text-[9px] text-[#586862]">{{ row.meta }}</p>
                </div>
                <div class="shrink-0 text-right">
                  <p class="tabular text-[11px] font-extrabold text-[#0F1C18]">{{ row.amount }}</p>
                  <span
                    class="inline-block rounded-full px-1.5 py-0.5 text-[8px] font-bold"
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

          <div class="mt-4 flex items-center justify-between text-xs text-white/60">
            <span class="flex items-center gap-1.5">
              <CheckCircle2 v-if="s.id === 'cobros' || s.id === 'recibos'" class="h-3.5 w-3.5 text-emerald-mint" />
              <AlertTriangle v-else-if="s.id === 'prestamos'" class="h-3.5 w-3.5 text-coin" />
              <Wallet v-else-if="s.id === 'caja'" class="h-3.5 w-3.5 text-emerald-mint" />
              <MapPin v-else-if="s.id === 'equipo'" class="h-3.5 w-3.5 text-coin" />
              <FileSpreadsheet v-else class="h-3.5 w-3.5 text-emerald-mint" />
              Incluido en el APK
            </span>
            <button
              type="button"
              class="font-bold text-emerald-mint hover:underline"
              @click="emit('inspect', s)"
            >
              Ver detalles →
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
