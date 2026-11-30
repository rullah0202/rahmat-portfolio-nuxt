<!-- File: components/Hero.vue -->
<template>
  <section id="hero" class="relative w-full min-h-[620px] h-screen bg-gray-900 text-white flex items-center justify-center overflow-hidden">
    <div class="absolute inset-0 z-0">
      <img
        src="/assets/img/hero-img.webp"
        alt="Rahmat Ullah - Senior Full-Stack Laravel & Nuxt.js Developer"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#0b0f19]/90"></div>
    </div>

    <div class="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 w-full max-w-4xl mx-auto">
      <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs md:text-sm font-medium text-blue-200 mb-5">
        <i class="bi bi-patch-check-fill text-blue-400"></i>
        <span>7+ Years Laravel &amp; Nuxt.js • Nearly 20 Years Across IT &amp; Industry Sectors</span>
      </span>

      <h1 class="text-4xl sm:text-5xl md:text-[68px] font-bold font-poppins mb-4 leading-tight drop-shadow-lg">
        I am Rahmat Ullah
      </h1>

      <p class="text-xl sm:text-2xl md:text-4xl font-medium drop-shadow-md min-h-[44px] text-blue-100">
        <span ref="typedElement"></span>
      </p>

      <p class="text-sm sm:text-base text-gray-200 max-w-2xl mt-4 mb-8 leading-relaxed">
        I build ready-to-deploy Enterprise ERP, Multi-Warehouse Inventory &amp; Barcode POS software, and custom full-stack web applications tailored to real business workflows.
      </p>

      <!-- Dual Conversion CTAs -->
      <div class="flex flex-wrap items-center justify-center gap-3.5">
        <a
          href="#portfolio"
          class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm md:text-base rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
        >
          <i class="bi bi-rocket-takeoff"></i>
          <span>Explore Live ERP &amp; POS Demo</span>
        </a>

        <a
          href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20would%20like%20to%20discuss%20buying%20your%20software%20or%20hiring%20you%20for%20a%20project."
          target="_blank"
          rel="noopener"
          class="px-6 py-3 bg-white/10 hover:bg-white text-white hover:text-gray-900 border border-white/30 backdrop-blur-sm font-semibold text-sm md:text-base rounded-full transition-all duration-300 inline-flex items-center gap-2"
        >
          <i class="bi bi-whatsapp"></i>
          <span>Buy Software / Hire Me</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import Typed from 'typed.js'

const typedElement = ref(null)
let typedInstance = null

onMounted(() => {
  if (!typedElement.value) return
  typedInstance = new Typed(typedElement.value, {
    strings: [
      'Senior Full-Stack Laravel Developer',
      'Enterprise ERP &amp; POS Architect',
      'Nuxt.js &amp; Inertia.js Specialist',
    ],
    typeSpeed: 70,
    backSpeed: 45,
    backDelay: 1600,
    loop: true,
  })
})

onBeforeUnmount(() => {
  if (typedInstance) {
    typedInstance.destroy()
    typedInstance = null
  }
})
</script>