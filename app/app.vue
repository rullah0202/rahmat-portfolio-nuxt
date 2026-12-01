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
    href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20visited%20rullah.com%20and%20would%20like%20to%20discuss%20a%20software%20or%20web%20project."
    target="_blank"
    rel="noopener"
    aria-label="Chat with Rahmat Ullah on WhatsApp"
    class="fixed bottom-6 right-6 z-[99] bg-[#25D366] text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-xl hover:bg-[#128C7E] hover:-translate-y-1 hover:scale-110 transition-all duration-300 cursor-pointer"
    title="Chat with me on WhatsApp"
  >
    <i class="bi bi-whatsapp"></i>
  </a>
</template>

<script setup>
import { useSeoMeta, useHead } from '#imports'

const siteTitle = 'Rahmat Ullah | Senior Laravel & Nuxt.js Developer | Custom ERP, Inventory & POS Software'
const siteDescription =
  'Senior Full-Stack Laravel & Nuxt.js Developer (7+ years, with Inertia.js & Vue 3) backed by nearly 20 years of cross-industry IT & management experience. Creator of Enterprise Multi-Warehouse Inventory (IMS), Barcode POS ERP & Luxury Nuxt.js E-Commerce with 2FA.'
const ogImageUrl = 'https://rullah.com/assets/img/portfolio/inv.png'

useSeoMeta({
  title: siteTitle,
  description: siteDescription,
  keywords:
    'Rahmat Ullah, Senior Laravel Developer, Nuxt.js Developer, Inertia.js Developer, Vue.js Developer, Laravel Inventory Management System, Multi-Warehouse POS Software, FIFO FEFO Inventory ERP, Laravel Nuxt E-Commerce, 2FA Admin Panel, Custom ERP Software Developer, Full Stack Web Developer Bangladesh',
  author: 'Rahmat Ullah',
  robots: 'index, follow',
  ogTitle: 'Rahmat Ullah — Senior Laravel & Nuxt.js Developer | Enterprise ERP, POS & E-Commerce',
  ogDescription:
    'Try live demos of Multi-Warehouse Inventory (IMS) & Barcode POS ERP, plus Luxury Laravel & Nuxt.js Boutique E-Commerce with 2FA Admin Panel. Ready-to-deploy software & custom builds.',
  ogUrl: 'https://rullah.com/',
  ogSiteName: 'Rahmat Ullah Portfolio',
  ogType: 'website',
  ogImage: ogImageUrl,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rahmat Ullah — Senior Laravel & Nuxt.js Developer | ERP, POS & E-Commerce',
  twitterDescription:
    'Multi-Warehouse Inventory, FIFO/FEFO Batch Accounting, Barcode POS ERP & Luxury Laravel/Nuxt.js E-Commerce with 2FA.',
  twitterImage: ogImageUrl,
})

// Combined JSON-LD Structured Data (Person + WebSite + Both Flagship SoftwareApplications)
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://rullah.com/#website',
      url: 'https://rullah.com/',
      name: 'Rahmat Ullah — Senior Laravel & Nuxt.js Developer',
      description: siteDescription,
    },
    {
      '@type': 'Person',
      '@id': 'https://rullah.com/#person',
      name: 'Rahmat Ullah',
      url: 'https://rullah.com/',
      image: 'https://rullah.com/assets/img/profile-img.webp',
      jobTitle: 'Senior Full-Stack Laravel & Nuxt.js Developer',
      description: siteDescription,
      email: 'mailto:rullah0202@gmail.com',
      telephone: '+8801915810202',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '36/1/B, Shah Ali Bagh, Mirpur-1',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      sameAs: [
        'https://www.linkedin.com/in/rullah0202/',
        'https://x.com/rullah0202',
        'https://www.facebook.com/rullah0202',
        'https://www.instagram.com/rullah0202/',
      ],
      knowsAbout: [
        'Laravel',
        'Nuxt.js',
        'Inertia.js',
        'Vue.js',
        'MySQL',
        'Two-Factor Authentication (2FA)',
        'Enterprise Resource Planning (ERP)',
        'Inventory Management Systems (IMS)',
        'Point of Sale (POS) Software',
        'E-Commerce Development',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://inv.rullah.com/#software',
      name: 'Enterprise IMS & Multi-Warehouse Barcode POS ERP',
      operatingSystem: 'Web, Cloud, PWA',
      applicationCategory: 'BusinessApplication',
      description:
        'Enterprise Multi-Warehouse & Single-Store Inventory Management System with FIFO/FEFO Batch Valuation, Physical Rack/Bin Locator, Bulk-to-Base UoM Conversion, B2B Invoicing, 2FA, and Fast Barcode POS built with Laravel 12, Inertia.js & Vue 3.',
      url: 'https://inv.rullah.com/',
      image: ogImageUrl,
      author: {
        '@id': 'https://rullah.com/#person',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://demoboutique.rullah.com/#software',
      name: 'Luxury Boutique E-Commerce & Executive Admin Panel',
      operatingSystem: 'Web, Cloud, PWA',
      applicationCategory: 'BusinessApplication',
      description:
        'Decoupled Laravel & Nuxt.js Luxury Boutique E-Commerce storefront (PWA) paired with a dark-mode Executive Admin Panel featuring Two-Factor Authentication (2FA), Staff RBAC, Return Management, Customer CRM, Support Inbox, and PDF/Excel exports.',
      url: 'https://demoboutique.rullah.com/',
      image: 'https://rullah.com/assets/img/portfolio/apidemoboutique.webp',
      author: {
        '@id': 'https://rullah.com/#person',
      },
    },
  ],
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData),
    },
  ],
})
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>