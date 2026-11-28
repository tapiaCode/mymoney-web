<script setup>
import { Download, MessageCircle, Mail, MapPin, ShieldCheck, Github, Code2, ExternalLink } from 'lucide-vue-next'
import { RELEASE, whatsappUrl } from '@/config/release.js'

defineEmits(['download', 'open-privacy'])
</script>

<template>
  <footer class="border-t border-white/10 bg-obsidian pb-24 pt-16 text-white md:pb-14">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Closing High-Impact CTA Banner -->
      <div
        class="relative overflow-hidden rounded-3xl border border-emerald-mint/30 bg-gradient-to-r from-emerald-brand/80 via-obsidian-elevated to-obsidian-surface p-6 shadow-2xl sm:p-12"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="min-w-0 lg:col-span-8">
            <p class="text-xs font-extrabold uppercase tracking-wider text-coin">Empieza hoy mismo</p>
            <h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Deja el cuaderno hoy y controla cada cobro desde tu Android.
            </h2>
            <p class="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Descarga el último release oficial de MyMoney directo desde GitHub, inicia sesión con Google y prueba
              todas las funciones gratis durante {{ RELEASE.trialDays }} días (luego solo Bs. {{ RELEASE.priceMonthlyBs }}/mes).
            </p>
          </div>
          <div class="flex min-w-0 flex-col gap-3 lg:col-span-4 lg:items-end">
            <button
              type="button"
              class="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-emerald-mint px-6 py-4 text-sm font-extrabold text-obsidian shadow-xl shadow-emerald-mint/25 transition hover:brightness-110 lg:w-auto"
              @click="$emit('download', 'footer-cta')"
            >
              <Download class="h-5 w-5" />
              <span>Descargar último APK ({{ RELEASE.sizeLabel }})</span>
            </button>
            <a
              :href="whatsappUrl('Hola, quiero información sobre MyMoney para mi negocio de préstamos.')"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/30 lg:w-auto"
            >
              <MessageCircle class="h-4 w-4 text-emerald-mint" />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer Links -->
      <div class="mt-14 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <img src="/app-icon.svg" alt="MyMoney" width="32" height="32" class="h-8 w-8 rounded-lg" />
            <span class="text-base font-extrabold">MyMoney Bolivia</span>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-white/60">
            Software creado en <strong class="text-white/85">Santa Cruz de la Sierra, Bolivia</strong> para prestamistas y
            rutas de cobranza diaria. Distribución directa oficial para Android.
          </p>
          <a
            :href="RELEASE.developerGithub"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-mint/25 bg-emerald-mint/10 px-3 py-1.5 text-xs font-bold text-emerald-mint transition hover:bg-emerald-mint/20"
          >
            <Code2 class="h-3.5 w-3.5" />
            <span>Desarrollado por {{ RELEASE.developerName }}</span>
          </a>
        </div>

        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider text-white/60">Secciones</p>
          <ul class="mt-3 space-y-2 text-sm text-white/75">
            <li><a href="#funciones" class="hover:text-emerald-mint">Funciones</a></li>
            <li><a href="#pantallas" class="hover:text-emerald-mint">Pantallas de la app</a></li>
            <li><a href="#simulador" class="hover:text-emerald-mint">Simulador de cuotas</a></li>
            <li><a href="#instalar" class="hover:text-emerald-mint">Guía de instalación APK</a></li>
            <li><a href="#planes" class="hover:text-emerald-mint">Planes (Bs. {{ RELEASE.priceMonthlyBs }}/mes)</a></li>
          </ul>
        </div>

        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider text-white/60">Soporte directo</p>
          <ul class="mt-3 space-y-2.5 text-sm text-white/75">
            <li>
              <a
                :href="whatsappUrl('Hola, necesito asistencia con MyMoney.')"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-emerald-mint"
              >
                <MessageCircle class="h-4 w-4 shrink-0 text-emerald-mint" />
                <span>{{ RELEASE.whatsappDisplay }}</span>
              </a>
            </li>
            <li>
              <a :href="`mailto:${RELEASE.email}`" class="inline-flex items-center gap-2 break-all hover:text-emerald-mint">
                <Mail class="h-4 w-4 shrink-0 text-coin" />
                <span>{{ RELEASE.email }}</span>
              </a>
            </li>
            <li class="inline-flex items-center gap-2 text-white/75">
              <MapPin class="h-4 w-4 shrink-0 text-emerald-mint" />
              <span>{{ RELEASE.city }}</span>
            </li>
          </ul>
        </div>

        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider text-white/60">Releases y legal</p>
          <ul class="mt-3 space-y-2.5 text-sm text-white/75">
            <li>
              <a
                :href="RELEASE.releasesPageUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-emerald-mint"
              >
                <Github class="h-4 w-4 shrink-0 text-emerald-mint" />
                <span>Releases en GitHub</span>
                <ExternalLink class="h-3 w-3 opacity-60" />
              </a>
            </li>
            <li>
              <button type="button" class="inline-flex items-center gap-2 hover:text-emerald-mint" @click="$emit('open-privacy')">
                <ShieldCheck class="h-4 w-4 shrink-0 text-emerald-mint" />
                <span>Política de Privacidad</span>
              </button>
            </li>
            <li class="text-xs text-white/55">Paquete: <code class="font-mono text-white/80">{{ RELEASE.packageId }}</code></li>
            <li class="text-xs text-white/55">Release actual: v{{ RELEASE.version }} ({{ RELEASE.sizeLabel }})</li>
          </ul>
        </div>
      </div>

      <p class="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
        © {{ new Date().getFullYear() }} MyMoney · Creado en Santa Cruz de la Sierra, Bolivia por
        <a
          :href="RELEASE.developerGithub"
          target="_blank"
          rel="noopener noreferrer"
          class="font-bold text-emerald-mint hover:underline"
        >
          {{ RELEASE.developerName }}
        </a>
      </p>
    </div>
  </footer>
</template>
