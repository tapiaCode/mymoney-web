<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RELEASE, hydrateReleaseMeta } from '@/config/release.js'
import Navbar from '@/components/Navbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import MarqueeTicker from '@/components/MarqueeTicker.vue'
import EditorialStory from '@/components/EditorialStory.vue'
import AppGallery from '@/components/AppGallery.vue'
import BentoFeatures from '@/components/BentoFeatures.vue'
import LoanSimulator from '@/components/LoanSimulator.vue'
import InstallGuide from '@/components/InstallGuide.vue'
import PricingSection from '@/components/PricingSection.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import FooterSection from '@/components/FooterSection.vue'
import StickyMobileBar from '@/components/StickyMobileBar.vue'
import DownloadDialog from '@/components/DownloadDialog.vue'
import ScreenLightbox from '@/components/ScreenLightbox.vue'
import PrivacyDialog from '@/components/PrivacyDialog.vue'

const downloadModalOpen = ref(false)
const privacyModalOpen = ref(false)
const inspectedScreen = ref(null)
const progressRef = ref(null)

function triggerDownload() {
  downloadModalOpen.value = true
  const link = document.createElement('a')
  link.href = RELEASE.apkUrl
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

let removeScrollFallback

onMounted(() => {
  hydrateReleaseMeta()

  // Scroll-progress fallback only where CSS animation-timeline: scroll() is unsupported
  if (
    !CSS.supports('animation-timeline', 'scroll()') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
    progressRef.value
  ) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      if (progressRef.value) {
        progressRef.value.style.transform = `scaleX(${pct})`
      }
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    removeScrollFallback = () => window.removeEventListener('scroll', updateProgress)
  }
})

onUnmounted(() => {
  removeScrollFallback?.()
})
</script>

<template>
  <!-- Purely decorative scroll progress indicator -->
  <div id="scroll-progress" ref="progressRef" aria-hidden="true" />

  <div class="min-h-screen bg-obsidian text-white">
    <Navbar @download="triggerDownload" />

    <main>
      <HeroSection @download="triggerDownload" />
      <MarqueeTicker />
      <EditorialStory />
      <AppGallery @inspect="s => (inspectedScreen = s)" />
      <BentoFeatures />
      <LoanSimulator @download="triggerDownload" />
      <InstallGuide @download="triggerDownload" />
      <PricingSection @download="triggerDownload" />
      <FaqAccordion />
    </main>

    <FooterSection @download="triggerDownload" @open-privacy="privacyModalOpen = true" />
    <StickyMobileBar @download="triggerDownload" />

    <!-- Native Top-Layer Modals (<dialog>) -->
    <DownloadDialog :open="downloadModalOpen" @close="downloadModalOpen = false" />
    <ScreenLightbox
      :screen="inspectedScreen"
      @close="inspectedScreen = null"
      @download="triggerDownload"
    />
    <PrivacyDialog :open="privacyModalOpen" @close="privacyModalOpen = false" />
  </div>
</template>
