<script setup>
import { ref, computed } from 'vue'
import {
  HandCoins,
  FileText,
  Wallet,
  Users,
  BarChart3,
  Sun,
  Moon,
  WifiOff,
  Wifi,
  MapPin,
  Phone,
  MessageCircle,
  Printer,
  CheckCircle2,
  X,
  TrendingUp,
} from 'lucide-vue-next'
import { formatBs } from '@/config/release.js'

const dark = ref(false)
const offline = ref(false)
const activeTab = ref('cobros')
const receiptOpen = ref(false)
const selectedClient = ref(null)
const collectedIds = ref([])

const tilt = ref({ rx: 0, ry: 0 })

function handlePointerMove(e) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = e.currentTarget.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  tilt.value = {
    rx: Number((-py * 7).toFixed(2)),
    ry: Number((px * 9).toFixed(2)),
  }
}

function resetTilt() {
  tilt.value = { rx: 0, ry: 0 }
}

const clients = [
  {
    id: 1,
    name: 'Carlos Mamani Choque',
    alias: 'Don Carlos Carnicería',
    address: 'Av. Grigotá · Mercado La Ramada',
    quota: 100,
    balance: 2400,
    paid: 6,
    total: 24,
    lateDays: 2,
    lateFee: 18,
  },
  {
    id: 2,
    name: 'María Elena Flores',
    alias: 'Doña Mary Abarrotes',
    address: 'Mercado Mutualista · Puesto 42',
    quota: 90,
    balance: 1800,
    paid: 10,
    total: 20,
    lateDays: 0,
    lateFee: 0,
  },
  {
    id: 3,
    name: 'Juan Carlos Condori',
    alias: 'Ferretería El Sur',
    address: 'Plan 3000 · Av. Principal #210',
    quota: 150,
    balance: 1950,
    paid: 13,
    total: 26,
    lateDays: 0,
    lateFee: 0,
  },
]

const collectedToday = computed(() =>
  clients
    .filter((c) => collectedIds.value.includes(c.id))
    .reduce((acc, c) => acc + c.quota + c.lateFee, 0) + 1240
)

function openCobrar(client) {
  selectedClient.value = client
  if (!collectedIds.value.includes(client.id)) {
    collectedIds.value.push(client.id)
  }
  receiptOpen.value = true
}

const tabs = [
  { id: 'cobros', label: 'Cobros', icon: HandCoins },
  { id: 'prestamos', label: 'Préstamos', icon: FileText },
  { id: 'caja', label: 'Caja', icon: Wallet },
  { id: 'equipo', label: 'Equipo', icon: Users },
  { id: 'reportes', label: 'Reportes', icon: BarChart3 },
]

const phoneTransform = computed(() => ({
  transform: `perspective(1100px) rotateX(${tilt.value.rx}deg) rotateY(${tilt.value.ry}deg)`,
}))
</script>

<template>
  <div
    class="relative mx-auto w-full max-w-[324px] select-none sm:max-w-[348px]"
    @pointermove="handlePointerMove"
    @pointerleave="resetTilt"
  >
    <!-- Interactive demo hints above device -->
    <div class="mb-3 flex items-center justify-between gap-2 px-1">
      <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-mint">
        <span class="h-2 w-2 rounded-full bg-emerald-mint animate-pulse-soft" />
        Demo interactivo real
      </span>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition"
        :class="
          offline
            ? 'border-coin/50 bg-coin/15 text-coin'
            : 'border-white/15 bg-white/5 text-white/80 hover:border-white/30'
        "
        @click="offline = !offline"
      >
        <WifiOff v-if="offline" class="h-3 w-3" />
        <Wifi v-else class="h-3 w-3 text-emerald-mint" />
        {{ offline ? 'Sin señal (ON)' : 'Simular Sin Señal' }}
      </button>
    </div>

    <!-- Android Phone Frame -->
    <div
      class="relative rounded-[2.6rem] border-[7px] border-[#1A2D27] bg-[#0B1713] p-1.5 shadow-[0_30px_90px_-20px_rgba(11,93,75,0.65)] transition-transform duration-200 ease-out will-change-transform"
      :style="phoneTransform"
    >
      <!-- Side power / volume buttons -->
      <span class="absolute -right-[10px] top-28 h-12 w-[3px] rounded-r bg-[#284239]" aria-hidden="true" />
      <span class="absolute -left-[10px] top-24 h-10 w-[3px] rounded-l bg-[#284239]" aria-hidden="true" />
      <span class="absolute -left-[10px] top-36 h-10 w-[3px] rounded-l bg-[#284239]" aria-hidden="true" />

      <!-- Screen -->
      <div
        class="relative flex h-[590px] flex-col overflow-hidden rounded-[2rem] border transition-colors duration-300"
        :class="
          dark
            ? 'border-[#22302B] bg-[#09100E] text-[#E8F0ED]'
            : 'border-[#DAE1DE] bg-[#F4F6F5] text-[#0F1C18]'
        "
      >
        <!-- Android Status Bar + Punch Hole -->
        <div class="relative flex items-center justify-between px-5 pb-1 pt-2.5 text-[10px] font-bold">
          <span>09:41</span>
          <span
            class="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-black ring-2 ring-white/10"
            aria-hidden="true"
          />
          <span class="flex items-center gap-1 opacity-75">
            <span>{{ offline ? 'Sin red' : '5G' }}</span>
            <span>100%</span>
          </span>
        </div>

        <!-- App TopBar -->
        <div
          class="flex items-center gap-2.5 border-b px-3.5 py-2.5 transition-colors"
          :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
        >
          <img src="/app-icon.svg" alt="" width="28" height="28" class="h-7 w-7 rounded-lg" />
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5">
              <p class="truncate text-xs font-extrabold leading-tight">Créditos Santa Cruz</p>
              <span
                class="rounded px-1 py-0.5 text-[9px] font-bold"
                :class="dark ? 'bg-[#113228] text-[#34D399]' : 'bg-[#E1F0EA] text-[#0B5D4B]'"
              >
                BO
              </span>
            </div>
            <p class="text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
              Dueño · Ruta 1 La Ramada
            </p>
          </div>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full transition"
            :class="dark ? 'bg-[#0C1512] text-[#F2B33D]' : 'bg-[#ECF1EF] text-[#586862]'"
            :aria-label="dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
            @click="dark = !dark"
          >
            <Sun v-if="dark" class="h-4 w-4" />
            <Moon v-else class="h-4 w-4" />
          </button>
        </div>

        <!-- Offline Banner (exact replica of App.vue) -->
        <div
          v-if="offline"
          class="flex items-center gap-2 px-3 py-1.5 text-[10px] font-semibold"
          :class="dark ? 'bg-[#3A2C0E] text-[#F2B33D]' : 'bg-[#FCF1D6] text-[#C48412]'"
        >
          <WifiOff class="h-3.5 w-3.5 shrink-0" />
          <span>Sin conexión. Los cobros se guardan y se envían al volver la señal.</span>
        </div>

        <!-- Main Screen Body -->
        <div class="flex-1 overflow-y-auto px-3 py-3 hide-scrollbar">
          <!-- TAB 1: COBROS -->
          <div v-if="activeTab === 'cobros'" class="space-y-2.5">
            <div class="flex items-end justify-between">
              <div>
                <h3 class="text-sm font-extrabold">Cobros de hoy</h3>
                <p class="text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                  Ordenados según tu recorrido
                </p>
              </div>
              <span
                class="rounded-full px-2 py-0.5 text-[10px] font-bold"
                :class="dark ? 'bg-[#10301E] text-[#4ADE80]' : 'bg-[#DCF5E4] text-[#15803D]'"
              >
                Toca "Cobrar"
              </span>
            </div>

            <div class="grid grid-cols-3 gap-1.5">
              <div
                class="rounded-xl border p-2"
                :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
              >
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Meta</p>
                <p class="tabular text-xs font-extrabold">Bs. 2.500</p>
              </div>
              <div
                class="rounded-xl border p-2"
                :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
              >
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Cobrado</p>
                <p class="tabular text-xs font-extrabold" :class="dark ? 'text-[#4ADE80]' : 'text-[#15803D]'">
                  {{ formatBs(collectedToday) }}
                </p>
              </div>
              <div
                class="rounded-xl border p-2"
                :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
              >
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Pend.</p>
                <p class="tabular text-xs font-extrabold" :class="dark ? 'text-[#FBBF24]' : 'text-[#B45309]'">
                  {{ Math.max(0, clients.length - collectedIds.length) }}
                </p>
              </div>
            </div>

            <div
              v-for="c in clients"
              :key="c.id"
              class="rounded-2xl border p-3 transition-colors"
              :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="truncate text-xs font-extrabold">{{ c.name }}</p>
                  <p class="truncate text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                    "{{ c.alias }}"
                  </p>
                  <p class="mt-0.5 flex items-center gap-1 truncate text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                    <MapPin class="h-2.5 w-2.5 shrink-0" />
                    {{ c.address }}
                  </p>
                </div>
                <div class="shrink-0 text-right">
                  <p class="text-[9px] font-bold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Cuota</p>
                  <p class="tabular text-xs font-extrabold">{{ formatBs(c.quota) }}</p>
                </div>
              </div>

              <div class="mt-2 flex flex-wrap gap-1">
                <span
                  v-if="c.lateDays > 0 && !collectedIds.includes(c.id)"
                  class="rounded-full px-2 py-0.5 text-[9px] font-bold"
                  :class="dark ? 'bg-[#3C1414] text-[#F87171]' : 'bg-[#FDE2E2] text-[#B91C1C]'"
                >
                  {{ c.lateDays }}d atraso · Mora {{ formatBs(c.lateFee) }}
                </span>
                <span
                  v-if="collectedIds.includes(c.id)"
                  class="rounded-full px-2 py-0.5 text-[9px] font-bold"
                  :class="
                    offline
                      ? dark
                        ? 'bg-[#3A2C0E] text-[#F2B33D]'
                        : 'bg-[#FCF1D6] text-[#C48412]'
                      : dark
                        ? 'bg-[#10301E] text-[#4ADE80]'
                        : 'bg-[#DCF5E4] text-[#15803D]'
                  "
                >
                  {{ offline ? 'En cola offline · ' : 'Pagó · ' }}{{ formatBs(c.quota + c.lateFee) }}
                </span>
              </div>

              <div class="mt-2.5 flex gap-1.5">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-xl border"
                  :class="dark ? 'border-[#22302B] bg-[#0C1512]' : 'border-[#DAE1DE] bg-[#ECF1EF]'"
                >
                  <Phone class="h-3.5 w-3.5" />
                </span>
                <button
                  type="button"
                  class="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl text-[11px] font-extrabold transition active:scale-[0.98]"
                  :class="
                    dark
                      ? 'bg-[#34D399] text-[#04281E]'
                      : 'bg-[#0B5D4B] text-white'
                  "
                  @click="openCobrar(c)"
                >
                  <CheckCircle2 v-if="collectedIds.includes(c.id)" class="h-3.5 w-3.5" />
                  <HandCoins v-else class="h-3.5 w-3.5" />
                  {{ collectedIds.includes(c.id) ? 'Ver recibo' : 'Cobrar cuota' }}
                </button>
              </div>
            </div>
          </div>

          <!-- TAB 2: PRÉSTAMOS -->
          <div v-else-if="activeTab === 'prestamos'" class="space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold">Préstamos activos</h3>
              <span
                class="rounded-xl px-2.5 py-1 text-[10px] font-bold"
                :class="dark ? 'bg-[#34D399] text-[#04281E]' : 'bg-[#0B5D4B] text-white'"
              >
                + Nuevo
              </span>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="rounded-xl border p-2.5" :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'">
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Por cobrar</p>
                <p class="tabular text-sm font-extrabold" :class="dark ? 'text-[#34D399]' : 'text-[#0B5D4B]'">Bs. 18.450</p>
              </div>
              <div class="rounded-xl border p-2.5" :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'">
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Al día</p>
                <p class="tabular text-sm font-extrabold" :class="dark ? 'text-[#4ADE80]' : 'text-[#15803D]'">92%</p>
              </div>
            </div>
            <div
              v-for="c in clients"
              :key="c.id"
              class="rounded-2xl border p-3"
              :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
            >
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="text-xs font-extrabold">{{ c.name }}</p>
                  <p class="text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                    Diario · {{ c.total }} × {{ formatBs(c.quota) }} · 20%
                  </p>
                </div>
                <p class="tabular text-xs font-extrabold">{{ formatBs(c.balance) }}</p>
              </div>
              <div class="mt-2 h-1.5 overflow-hidden rounded-full" :class="dark ? 'bg-[#0C1512]' : 'bg-[#ECF1EF]'">
                <div
                  class="h-full rounded-full"
                  :class="dark ? 'bg-[#34D399]' : 'bg-[#0B5D4B]'"
                  :style="{ width: `${Math.round((c.paid / c.total) * 100)}%` }"
                />
              </div>
              <p class="mt-1 text-right text-[10px] font-semibold" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                {{ c.paid }} de {{ c.total }} cuotas
              </p>
            </div>
          </div>

          <!-- TAB 3: CAJA -->
          <div v-else-if="activeTab === 'caja'" class="space-y-2.5">
            <h3 class="text-sm font-extrabold">Caja y Arqueo</h3>
            <div
              class="rounded-2xl border p-4 text-center"
              :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
            >
              <p class="text-[10px] font-bold uppercase tracking-wider" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                Efectivo esperado en caja
              </p>
              <p class="tabular mt-1 text-2xl font-extrabold" :class="dark ? 'text-[#34D399]' : 'text-[#0B5D4B]'">
                Bs. 4.850
              </p>
              <p class="mt-0.5 text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">
                Abierta hoy · 07:30
              </p>
            </div>
            <div
              class="divide-y rounded-2xl border text-[11px]"
              :class="dark ? 'divide-[#22302B] border-[#22302B] bg-[#111B18]' : 'divide-[#DAE1DE] border-[#DAE1DE] bg-white'"
            >
              <div class="flex justify-between px-3.5 py-2">
                <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Base inicial</span>
                <span class="tabular font-bold">Bs. 4.500</span>
              </div>
              <div class="flex justify-between px-3.5 py-2">
                <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Cobrado efectivo (18)</span>
                <span class="tabular font-bold" :class="dark ? 'text-[#4ADE80]' : 'text-[#15803D]'">+ Bs. 1.920</span>
              </div>
              <div class="flex justify-between px-3.5 py-2">
                <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Cobrado QR</span>
                <span class="tabular font-bold">Bs. 430</span>
              </div>
              <div class="flex justify-between px-3.5 py-2">
                <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Préstamos entregados</span>
                <span class="tabular font-bold" :class="dark ? 'text-[#F87171]' : 'text-[#B91C1C]'">- Bs. 1.500</span>
              </div>
              <div class="flex justify-between px-3.5 py-2">
                <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Gastos (combustible)</span>
                <span class="tabular font-bold" :class="dark ? 'text-[#F87171]' : 'text-[#B91C1C]'">- Bs. 70</span>
              </div>
            </div>
          </div>

          <!-- TAB 4: EQUIPO -->
          <div v-else-if="activeTab === 'equipo'" class="space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold">Cobradores · 2 de 5</h3>
              <span class="text-[10px] font-bold" :class="dark ? 'text-[#34D399]' : 'text-[#0B5D4B]'">+ Invitar</span>
            </div>
            <div
              v-for="col in [
                { name: 'Rodrigo Quispe', route: 'Ruta 1 · La Ramada', today: 'Bs. 1.480', goal: 'Bs. 1.800', pct: 82, ago: 'hace 2 min' },
                { name: 'Mateo Vargas', route: 'Ruta 2 · Plan 3000', today: 'Bs. 1.950', goal: 'Bs. 2.000', pct: 97, ago: 'hace 5 min' },
              ]"
              :key="col.name"
              class="rounded-2xl border p-3 space-y-2"
              :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs font-extrabold">{{ col.name }}</p>
                  <p class="text-[10px]" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">{{ col.route }}</p>
                </div>
                <span
                  class="rounded-full px-2 py-0.5 text-[9px] font-bold"
                  :class="dark ? 'bg-[#10301E] text-[#4ADE80]' : 'bg-[#DCF5E4] text-[#15803D]'"
                >
                  Activo
                </span>
              </div>
              <div>
                <div class="flex justify-between text-[10px]">
                  <span :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Meta hoy</span>
                  <span class="tabular font-bold">{{ col.today }} / {{ col.goal }}</span>
                </div>
                <div class="mt-1 h-1.5 overflow-hidden rounded-full" :class="dark ? 'bg-[#0C1512]' : 'bg-[#ECF1EF]'">
                  <div
                    class="h-full rounded-full"
                    :class="dark ? 'bg-[#34D399]' : 'bg-[#0B5D4B]'"
                    :style="{ width: `${col.pct}%` }"
                  />
                </div>
              </div>
              <p class="flex items-center gap-1 text-[10px] font-semibold" :class="dark ? 'text-[#34D399]' : 'text-[#0B5D4B]'">
                <MapPin class="h-3 w-3" /> Ubicación {{ col.ago }} · Ver en mapa
              </p>
            </div>
          </div>

          <!-- TAB 5: REPORTES -->
          <div v-else class="space-y-2.5">
            <h3 class="text-sm font-extrabold">Reportes · Últimos 7 días</h3>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="rounded-xl border p-2.5" :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'">
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Ganancia cobrada</p>
                <p class="tabular text-xs font-extrabold" :class="dark ? 'text-[#F2B33D]' : 'text-[#C48412]'">Bs. 3.420</p>
              </div>
              <div class="rounded-xl border p-2.5" :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'">
                <p class="text-[9px] font-semibold uppercase" :class="dark ? 'text-[#93A39D]' : 'text-[#586862]'">Flujo neto</p>
                <p class="tabular text-xs font-extrabold" :class="dark ? 'text-[#4ADE80]' : 'text-[#15803D]'">+ Bs. 6.890</p>
              </div>
            </div>
            <div class="rounded-2xl border p-3" :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'">
              <p class="mb-2 flex items-center gap-1.5 text-xs font-bold">
                <TrendingUp class="h-3.5 w-3.5 text-emerald-mint" />
                Cobrado por día
              </p>
              <div class="flex h-20 items-end gap-1.5 border-b pb-1" :class="dark ? 'border-[#22302B]' : 'border-[#DAE1DE]'">
                <div
                  v-for="(h, idx) in [52, 74, 65, 92, 81, 98, 70]"
                  :key="idx"
                  class="flex-1 rounded-t-md transition-all"
                  :class="dark ? 'bg-[#34D399]/80' : 'bg-[#0B5D4B]/85'"
                  :style="{ height: `${h}%` }"
                />
              </div>
              <div class="mt-2 grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                <span class="rounded-lg py-1.5 text-center" :class="dark ? 'bg-[#0C1512]' : 'bg-[#ECF1EF]'">Exportar Excel</span>
                <span class="rounded-lg py-1.5 text-center" :class="dark ? 'bg-[#0C1512]' : 'bg-[#ECF1EF]'">Exportar PDF</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Navigation (5 tabs) -->
        <nav
          class="grid grid-cols-5 border-t px-1 py-1.5 transition-colors"
          :class="dark ? 'border-[#22302B] bg-[#111B18]' : 'border-[#DAE1DE] bg-white'"
          aria-label="Navegación de demostración"
        >
          <button
            v-for="t in tabs"
            :key="t.id"
            type="button"
            class="flex flex-col items-center gap-0.5 py-1 text-[9px] font-bold transition"
            :class="
              activeTab === t.id
                ? dark
                  ? 'text-[#34D399]'
                  : 'text-[#0B5D4B]'
                : dark
                  ? 'text-[#93A39D]'
                  : 'text-[#586862]'
            "
            @click="activeTab = t.id"
          >
            <span
              class="rounded-full px-2.5 py-0.5 transition"
              :class="
                activeTab === t.id
                  ? dark
                    ? 'bg-[#113228]'
                    : 'bg-[#E1F0EA]'
                  : ''
              "
            >
              <component :is="t.icon" class="h-3.5 w-3.5" />
            </span>
            <span>{{ t.label }}</span>
          </button>
        </nav>

        <!-- Interactive 58mm Thermal Receipt Sheet Overlay -->
        <div
          v-if="receiptOpen && selectedClient"
          class="absolute inset-0 z-20 flex items-end bg-black/55 backdrop-blur-[2px]"
        >
          <div
            class="w-full rounded-t-3xl border-t p-4 shadow-2xl"
            :class="dark ? 'border-[#22302B] bg-[#111B18] text-[#E8F0ED]' : 'border-[#DAE1DE] bg-white text-[#0F1C18]'"
          >
            <div class="mb-2.5 flex items-center justify-between">
              <p class="text-xs font-extrabold">Comprobante de cobro</p>
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-full"
                :class="dark ? 'bg-[#0C1512]' : 'bg-[#ECF1EF]'"
                aria-label="Cerrar recibo"
                @click="receiptOpen = false"
              >
                <X class="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              class="rounded-2xl border border-dashed p-3 font-mono text-[10px] leading-relaxed"
              :class="dark ? 'border-[#22302B] bg-[#0C1512]' : 'border-[#DAE1DE] bg-[#F4F6F5]'"
            >
              <p class="font-bold">CRÉDITOS SANTA CRUZ</p>
              <p>{{ offline ? 'Cobro offline (pendiente envío)' : 'Recibo N° 00418' }}</p>
              <p>Cliente: {{ selectedClient.name }}</p>
              <p>Monto: {{ formatBs(selectedClient.quota + selectedClient.lateFee) }} (Efectivo)</p>
              <p v-if="selectedClient.lateFee">Mora: {{ formatBs(selectedClient.lateFee) }}</p>
              <p>Interés: {{ formatBs(Math.round(selectedClient.quota * 0.2)) }}</p>
              <p>Capital: {{ formatBs(selectedClient.quota - Math.round(selectedClient.quota * 0.2)) }}</p>
              <p class="mt-1 font-bold">
                Saldo: {{ formatBs(Math.max(0, selectedClient.balance - selectedClient.quota)) }}
              </p>
            </div>

            <div class="mt-3 flex gap-2">
              <button
                type="button"
                class="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-[11px] font-extrabold"
                :class="dark ? 'bg-[#34D399] text-[#04281E]' : 'bg-[#0B5D4B] text-white'"
                @click="receiptOpen = false"
              >
                <MessageCircle class="h-3.5 w-3.5" />
                WhatsApp
              </button>
              <button
                type="button"
                class="flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-bold"
                :class="dark ? 'border-[#22302B] bg-[#0C1512]' : 'border-[#DAE1DE] bg-[#ECF1EF]'"
                @click="receiptOpen = false"
              >
                <Printer class="h-3.5 w-3.5" />
                58mm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
