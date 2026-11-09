<!-- File: app.vue -->
<template>
  <div class="bg-white text-gray-800 antialiased font-poppins selection:bg-blue-600 selection:text-white">
    <Header />
    <main>
      <Hero />
      <About />
      <Resume />
      <Services />
      <Portfolio />
      <Contact />
    </main>
    <AppFooter />
  </div>

  <!-- WhatsApp Floating Button -->
  <a 
    href="https://wa.me/8801915810202" 
    target="_blank" 
    rel="noopener"
    class="fixed bottom-6 right-6 z-[99] bg-[#25D366] text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-xl hover:bg-[#128C7E] hover:-translate-y-1 hover:scale-110 transition-all duration-300 cursor-pointer"
    title="Chat with me on WhatsApp"
  >
    <i class="bi bi-whatsapp"></i>
  </a>
</template>

<script setup>
import { useSeoMeta, useHead } from '#imports'

useSeoMeta({
  title: 'Rahmat Ullah | Senior Laravel & Vue Developer | Custom ERP, Inventory & POS Software',
  description: 'Senior Full-Stack Laravel, Vue.js & Nuxt Developer with 7+ years experience. Creator of Enterprise Multi-Warehouse Inventory Management System (IMS), Barcode POS, and E-commerce Software.',
  keywords: 'Rahmat Ullah, Senior Laravel Developer, Vue.js Developer, Nuxt Developer, Inventory Management System Laravel, Multi-Warehouse POS Software, FIFO FEFO Inventory ERP, Custom ERP Software Developer, Web Developer Bangladesh',
  ogTitle: 'Rahmat Ullah — Senior Laravel Developer & Enterprise ERP/POS Creator',
  ogDescription: 'Explore live demos of Multi-Warehouse Inventory Management (IMS), Fast Barcode POS, and Full-Stack E-commerce systems built with Laravel, Vue & Nuxt.',
  ogUrl: 'https://rullah.com',
  ogType: 'website',
})

// Inject JSON-LD Structured Data so Google indexes both your Developer Profile and your Enterprise IMS Software
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Enterprise IMS & Multi-Warehouse POS ERP',
        operatingSystem: 'Web / Cloud',
        applicationCategory: 'BusinessApplication',
        description: 'Enterprise Multi-Warehouse Inventory Management System with FIFO/FEFO Batch Valuation, Rack/Bin Coordinates, B2B Invoicing, and Fast Barcode POS built with Laravel & Vue 3.',
        url: 'https://inv.rullah.com',
        author: {
          '@type': 'Person',
          name: 'Rahmat Ullah',
          jobTitle: 'Senior Laravel Developer',
          url: 'https://rullah.com',
        },
      }),
    },
  ],
})
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>