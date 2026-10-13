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
    <!-- Footer-er nam poriborton kora hoyeche -->
    <AppFooter />
  </div>
  <!-- WhatsApp Floating Button -->
<a 
  href="https://wa.me/8801915810202" 
  target="_blank" 
  class="fixed bottom-6 right-6 z-[99] bg-[#25D366] text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-xl hover:bg-[#128C7E] hover:-translate-y-1 hover:scale-110 transition-all duration-300 cursor-pointer"
  title="Chat with me on WhatsApp"
>
  <i class="bi bi-whatsapp"></i>
</a>
</template>

<script setup>
import { useSeoMeta } from '#imports'

useSeoMeta({
  title: 'Rahmat Ullah | Senior Laravel Developer',
  description: 'Senior Laravel Developer with 7+ years experience in Vue, Nuxt, and full-stack web development.',
  keywords: 'Rahmat Ullah, Laravel Developer, Vue.js Developer, Nuxt Developer, Web Developer, Software Developer, PHP Developer, Bangladesh',
})
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>