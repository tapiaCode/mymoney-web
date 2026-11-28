<script setup>
import { ref, computed } from 'vue'
import { SlidersHorizontal, Calendar, ArrowRight, Sparkles } from 'lucide-vue-next'
import { calculateLoanPlan, formatShortDate } from '@/lib/loanCalc.js'
import { formatBs } from '@/config/release.js'

defineEmits(['download'])

const principal = ref(2000)
const interestPercent = ref(20)
const installmentsCount = ref(24)
const modality = ref('DAILY')
const skipSundays = ref(true)

const modalities = [
  { id: 'DAILY', label: 'Diario' },
  { id: 'WEEKLY', label: 'Semanal' },
  { id: 'BIWEEKLY', label: 'Quincenal' },
  { id: 'MONTHLY', label: 'Mensual' },
]

const plan = computed(() =>
  calculateLoanPlan({
    principal: principal.value,
    interestPercent: interestPercent.value,
    installmentsCount: installmentsCount.value,
    modality: modality.value,
    skipSundays: skipSundays.value,
  })
)

const capitalSharePct = computed(() =>
  Math.round((plan.value.principal / plan.value.totalAmount) * 100)
)
</script>

<template>
  <section id="simulador" class="bg-obsidian py-20 text-white sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <!-- Left Controls -->
        <div class="min-w-0 lg:col-span-6">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-coin/30 bg-coin/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-coin"
          >
            <SlidersHorizontal class="h-3.5 w-3.5" />
            Simulador real del motor MyMoney
          </span>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Calcula tus cuotas exactamente como lo hace la app
          </h2>
          <p class="mt-3 text-base text-white/70">
            Mueve los controles y comprueba la lógica de interés plano, cuotas exactas y calendario sin domingos.
          </p>

          <div class="mt-8 space-y-6 rounded-3xl border border-white/10 bg-obsidian-surface p-6">
            <!-- Principal -->
            <div>
              <div class="flex items-center justify-between text-sm">
                <label for="sim-principal" class="font-bold text-white/85">Capital prestado</label>
                <span class="tabular text-lg font-extrabold text-emerald-mint">{{ formatBs(principal) }}</span>
              </div>
              <input
                id="sim-principal"
                v-model.number="principal"
                type="range"
                min="200"
                max="20000"
                step="100"
                class="mt-2.5 h-2 w-full cursor-pointer accent-emerald-mint"
              />
              <div class="mt-1 flex justify-between text-[11px] text-white/45">
                <span>Bs. 200</span>
                <span>Bs. 10.000</span>
                <span>Bs. 20.000</span>
              </div>
            </div>

            <!-- Interest & Installments -->
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <div class="flex items-center justify-between text-sm">
                  <label for="sim-interest" class="font-bold text-white/85">Interés plano</label>
                  <span class="tabular font-extrabold text-coin">{{ interestPercent }}%</span>
                </div>
                <input
                  id="sim-interest"
                  v-model.number="interestPercent"
                  type="range"
                  min="5"
                  max="50"
                  step="1"
                  class="mt-2.5 h-2 w-full cursor-pointer accent-coin"
                />
              </div>

              <div>
                <div class="flex items-center justify-between text-sm">
                  <label for="sim-installments" class="font-bold text-white/85">N° de cuotas</label>
                  <span class="tabular font-extrabold text-white">{{ installmentsCount }}</span>
                </div>
                <input
                  id="sim-installments"
                  v-model.number="installmentsCount"
                  type="range"
                  min="4"
                  max="60"
                  step="1"
                  class="mt-2.5 h-2 w-full cursor-pointer accent-emerald-mint"
                />
              </div>
            </div>

            <!-- Modality -->
            <div>
              <p class="text-sm font-bold text-white/85">Frecuencia de cobro</p>
              <div class="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button
                  v-for="m in modalities"
                  :key="m.id"
                  type="button"
                  class="rounded-xl border px-3 py-2.5 text-xs font-bold transition"
                  :class="
                    modality === m.id
                      ? 'border-emerald-mint bg-emerald-mint/15 text-emerald-mint'
                      : 'border-white/10 bg-obsidian text-white/70 hover:border-white/25 hover:text-white'
                  "
                  @click="modality = m.id"
                >
                  {{ m.label }}
                </button>
              </div>
            </div>

            <label v-if="modality === 'DAILY'" class="flex cursor-pointer items-center gap-3 text-sm text-white/85">
              <input v-model="skipSundays" type="checkbox" class="h-4 w-4 rounded accent-emerald-mint" />
              <span>Omitir domingos en el calendario de cuotas</span>
            </label>
          </div>
        </div>

        <!-- Right Result Card -->
        <div class="min-w-0 lg:col-span-6">
          <div class="rounded-3xl border border-emerald-mint/25 bg-gradient-to-br from-obsidian-elevated to-obsidian-surface p-5 shadow-2xl sm:p-7">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-white/55">Cuota estimada</p>
                <p class="tabular mt-1 text-4xl font-extrabold text-emerald-mint sm:text-5xl">
                  {{ formatBs(plan.installmentAmount) }}
                </p>
                <p v-if="plan.hasRemainder" class="mt-1 text-xs text-coin">
                  Última cuota con ajuste de centavos: {{ formatBs(plan.lastInstallmentAmount) }}
                </p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-obsidian px-4 py-3 text-left sm:text-right">
                <p class="text-[11px] font-semibold text-white/55">Fecha final estimada</p>
                <p class="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-white sm:justify-end">
                  <Calendar class="h-4 w-4 text-coin" />
                  {{ formatShortDate(plan.endDate) }}
                </p>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div class="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 sm:p-4">
                <p class="text-[11px] font-semibold text-white/55">Capital</p>
                <p class="tabular mt-1 text-base font-extrabold text-white sm:text-lg">{{ formatBs(plan.principal) }}</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 sm:p-4">
                <p class="text-[11px] font-semibold text-white/55">Ganancia</p>
                <p class="tabular mt-1 text-base font-extrabold text-coin sm:text-lg">+ {{ formatBs(plan.interestTotal) }}</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 sm:p-4">
                <p class="text-[11px] font-semibold text-white/55">Total a cobrar</p>
                <p class="tabular mt-1 text-base font-extrabold text-emerald-mint sm:text-lg">{{ formatBs(plan.totalAmount) }}</p>
              </div>
            </div>

            <!-- Allocation Visual Bar -->
            <div class="mt-6 rounded-2xl border border-white/10 bg-obsidian/60 p-4">
              <div class="flex items-center justify-between text-xs font-semibold">
                <span class="text-white/75">Composición del préstamo</span>
                <span class="tabular text-white/65">{{ capitalSharePct }}% Capital · {{ 100 - capitalSharePct }}% Interés</span>
              </div>
              <div class="mt-2.5 flex h-3 overflow-hidden rounded-full bg-white/10">
                <div class="bg-emerald-mint transition-all duration-300" :style="{ width: `${capitalSharePct}%` }" />
                <div class="bg-coin transition-all duration-300" :style="{ width: `${100 - capitalSharePct}%` }" />
              </div>
              <p class="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                <Sparkles class="h-3.5 w-3.5 text-coin" />
                En cada pago, MyMoney imputa en orden: <strong class="text-white">Mora → Interés → Capital</strong>.
              </p>
            </div>

            <button
              type="button"
              class="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-mint px-5 py-4 text-sm font-extrabold text-obsidian transition hover:brightness-110"
              @click="$emit('download', 'simulator')"
            >
              <span>Probarlo en la app ahora (7 días gratis)</span>
              <ArrowRight class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
