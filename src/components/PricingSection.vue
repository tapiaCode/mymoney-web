<script setup>
import { Check, QrCode, ShieldCheck, MessageCircle, Sparkles } from 'lucide-vue-next'
import { RELEASE, whatsappUrl } from '@/config/release.js'

defineEmits(['download'])

const features = [
  'Clientes y préstamos ilimitados',
  'Cobros sin conexión con cola anti-duplicados',
  `Hasta ${RELEASE.maxCollectors} cobradores y múltiples rutas`,
  'Monitoreo GPS transparente mientras la app está abierta',
  'Recibos térmicos 58mm y envío directo por WhatsApp',
  'Caja por usuario, gastos y arqueo diario',
  'Exportación completa a Excel (.xlsx) y PDF',
  'Respaldo automático en la nube y soporte WhatsApp',
]

const banks = ['BCP', 'BNB', 'Banco Unión', 'Mercantil Santa Cruz', 'BancoSol', 'Banco FIE', 'Tigo Money']
</script>

<template>
  <section id="planes" class="bg-obsidian py-20 text-white sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <span
          class="inline-flex items-center gap-2 rounded-full border border-emerald-mint/25 bg-emerald-mint/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-mint"
        >
          Transparente y en Bolivianos
        </span>
        <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Pruébalo {{ RELEASE.trialDays }} días gratis. Activa con QR Simple.
        </h2>
        <p class="mt-3 text-base text-white/70">
          Sin tarjetas de crédito ni contratos forzosos. Pagas solo cuando ya comprobaste que MyMoney ordena tu cartera.
        </p>
      </div>

      <div class="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
        <!-- Main Plan Card -->
        <div
          class="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-emerald-mint/40 bg-gradient-to-b from-obsidian-elevated to-obsidian-surface p-6 shadow-2xl sm:p-8 lg:col-span-7"
        >
          <div
            class="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-mint/15 blur-3xl"
            aria-hidden="true"
          />

          <div class="relative">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-emerald-mint">Plan Completo</p>
                <h3 class="mt-1 text-2xl font-extrabold">Todo incluido para tu negocio</h3>
              </div>
              <span class="inline-flex items-center gap-1.5 rounded-full bg-coin px-3.5 py-1 text-xs font-extrabold text-obsidian">
                <Sparkles class="h-3.5 w-3.5" />
                {{ RELEASE.trialDays }} días gratis al registrarte
              </span>
            </div>

            <div class="mt-6 flex items-baseline gap-2 border-b border-white/10 pb-6">
              <span class="tabular text-5xl font-extrabold text-white">Bs. {{ RELEASE.priceMonthlyBs }}</span>
              <span class="text-sm font-semibold text-white/60">/ mes · hasta {{ RELEASE.maxCollectors }} cobradores</span>
            </div>

            <ul class="mt-6 grid gap-3 sm:grid-cols-2">
              <li v-for="f in features" :key="f" class="flex items-start gap-2.5 text-sm text-white/85">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-mint/15 text-emerald-mint">
                  <Check class="h-3.5 w-3.5" />
                </span>
                <span>{{ f }}</span>
              </li>
            </ul>
          </div>

          <div class="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              class="w-full rounded-2xl bg-emerald-mint px-6 py-4 text-center text-sm font-extrabold text-obsidian shadow-lg shadow-emerald-mint/20 transition hover:brightness-110 sm:w-auto"
              @click="$emit('download', 'pricing')"
            >
              Descargar APK y empezar prueba gratis
            </button>
            <a
              :href="whatsappUrl('Hola, necesito una cotización para más de 5 cobradores en MyMoney.')"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-bold text-white transition hover:border-white/30 sm:w-auto"
            >
              <MessageCircle class="h-4 w-4 text-emerald-mint" />
              <span>¿Más de {{ RELEASE.maxCollectors }} cobradores?</span>
            </a>
          </div>
        </div>

        <!-- QR Simple Bolivia & Data Safety Card -->
        <div class="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5">
          <div class="rounded-3xl border border-white/10 bg-obsidian-surface p-7">
            <div class="flex items-center gap-3">
              <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-coin/15 text-coin">
                <QrCode class="h-6 w-6" />
              </span>
              <div>
                <h3 class="text-lg font-extrabold">Pago fácil con QR Simple Bolivia</h3>
                <p class="text-xs text-white/60">Cero comisiones bancarias · Activación rápida</p>
              </div>
            </div>

            <p class="mt-4 text-sm leading-relaxed text-white/75">
              Desde la misma app generas el código QR de pago o canjeas un código promocional. Envías tu comprobante por
              WhatsApp y tu licencia se activa en minutos.
            </p>

            <div class="mt-5 flex flex-wrap gap-2">
              <span
                v-for="bank in banks"
                :key="bank"
                class="rounded-lg border border-white/10 bg-obsidian px-2.5 py-1 text-[11px] font-bold text-white/80"
              >
                {{ bank }}
              </span>
            </div>
          </div>

          <div class="rounded-3xl border border-emerald-mint/25 bg-obsidian-surface p-7">
            <div class="flex items-center gap-3">
              <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-mint/15 text-emerald-mint">
                <ShieldCheck class="h-6 w-6" />
              </span>
              <div>
                <h3 class="text-lg font-extrabold">Tus datos nunca se bloquean</h3>
                <p class="text-xs text-white/60">Tranquilidad garantizada si olvidas renovar</p>
              </div>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-white/75">
              Si tu prueba o suscripción vence, la app pasa a <strong class="text-white">modo solo lectura</strong>: sigues
              viendo todos tus clientes, saldos e historial sin perder un solo registro hasta que renueves.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
