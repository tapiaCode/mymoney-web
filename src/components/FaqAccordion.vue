<script setup>
const faqs = [
  {
    q: '¿Es seguro descargar el APK si no está en Google Play Store?',
    a: 'Sí. Google Play restringe aplicaciones de préstamos entre particulares, por eso distribuimos MyMoney directamente desde nuestro sitio oficial. El APK no contiene publicidad, rastreadores ni permisos ocultos, y puedes verificar su firma digital SHA-256 en la sección de descarga.',
  },
  {
    q: '¿Qué hago si Android o Play Protect muestra un aviso al instalar?',
    a: 'Es un mensaje estándar de Android para cualquier aplicación descargada fuera de Play Store. Solo toca "Descargar de todos modos" en Chrome, habilita "Permitir desde esta fuente" y, si aparece Play Protect, presiona "Más detalles → Instalar de todas formas".',
  },
  {
    q: '¿Funciona si me quedo sin megas o sin señal en el mercado?',
    a: 'Sí. La hoja diaria de cobros queda guardada en el teléfono. Puedes registrar pagos sin internet y cada cobro se guarda en una cola segura con identificador único. Apenas vuelve la señal, se envía automáticamente sin duplicarse.',
  },
  {
    q: '¿Qué pasa si me roban el celular o cambio de teléfono?',
    a: 'No pierdes nada. Todos tus clientes, préstamos, pagos y cierres de caja están respaldados en la nube. Instalas el APK en el teléfono nuevo, inicias sesión con tu misma cuenta de Google y recuperas toda tu cartera en segundos.',
  },
  {
    q: '¿Cómo funciona el GPS de los cobradores?',
    a: 'Con total transparencia. La cuenta de un cobrador comparte su ubicación con el dueño solo mientras la aplicación está abierta, mostrando un aviso visible en pantalla. El historial de ubicaciones se borra automáticamente a los 30 días y Android permite desactivar el permiso si el usuario lo prefiere.',
  },
  {
    q: '¿Qué impresoras térmicas son compatibles?',
    a: 'MyMoney genera recibos formateados a 58 mm listos para imprimir desde Android en impresoras térmicas Bluetooth portátiles estándar, además de compartir el comprobante con un toque directamente al WhatsApp del cliente.',
  },
  {
    q: '¿Cómo se actualiza la aplicación cuando sale una versión nueva?',
    a: 'Descargas el nuevo APK desde esta misma página y lo instalas encima de tu versión actual. No pierdes tu sesión ni tus datos locales, y tu cartera se mantiene intacta en la nube.',
  },
]
</script>

<template>
  <section id="preguntas" class="bg-alabaster py-20 text-alabaster-ink sm:py-28">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-brand"
        >
          Dudas resueltas
        </span>
        <h2 id="faq-heading" class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Preguntas frecuentes antes de instalar
        </h2>
        <p class="mt-3 text-base text-alabaster-muted">
          Todo lo que necesitas saber sobre la instalación del APK, seguridad de tus datos y trabajo en ruta.
        </p>
      </div>

      <!-- Native <details> non-exclusive accordion (no headings inside <summary>) -->
      <section class="faq-accordion mt-10 space-y-3" aria-labelledby="faq-heading">
        <details v-for="(item, idx) in faqs" :key="item.q" :open="idx === 0">
          <summary class="text-sm sm:text-base">{{ item.q }}</summary>
          <div class="border-t border-alabaster-line/70 px-5 pb-5 pt-3 text-sm leading-relaxed text-alabaster-muted">
            {{ item.a }}
          </div>
        </details>
      </section>
    </div>
  </section>
</template>
