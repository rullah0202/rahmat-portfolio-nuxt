<!-- File: components/Portfolio.vue -->
<template>
  <section id="portfolio" class="py-14 md:py-20 bg-gray-50">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- Section Heading -->
      <div class="text-center mb-10 md:mb-12">
        <h2 class="text-3xl md:text-4xl font-semibold font-poppins capitalize mb-3 md:mb-4 text-gray-800 tracking-wider">
          Portfolio &amp; Ready Software
        </h2>
        <div class="w-14 h-[3px] bg-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Ready-to-deploy Enterprise ERP, POS &amp; Luxury E-Commerce platforms alongside custom full-stack web applications engineered with Laravel, Nuxt.js &amp; Inertia.js.
        </p>
      </div>

      <!-- Filters: All, Ready Software, Web -->
      <div class="flex justify-center gap-6 md:gap-8 mb-8 md:mb-10 border-b border-gray-200 pb-2 max-w-lg mx-auto">
        <button
          type="button"
          @click="activeFilter = '*'"
          :class="activeFilter === '*' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          All
        </button>
        <button
          type="button"
          @click="activeFilter = 'software'"
          :class="activeFilter === 'software' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          Ready Software (ERP &amp; E-Com)
        </button>
        <button
          type="button"
          @click="activeFilter = 'web'"
          :class="activeFilter === 'web' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          Web Applications
        </button>
      </div>

      <!-- Flagship Ready-to-Deploy Software Spotlights (ERP/POS + Boutique E-Commerce with 2FA) -->
      <div
        v-if="activeFilter === '*' || activeFilter === 'software'"
        class="space-y-8 mb-10"
      >
        <article
          v-for="product in flagshipProducts"
          :key="product.id"
          class="bg-white rounded-2xl border border-blue-100 shadow-lg overflow-hidden"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <!-- Preview Image -->
            <div class="lg:col-span-6 bg-[#0b1120] relative flex items-center justify-center p-4 md:p-6 min-h-[240px]">
              <span class="absolute top-4 left-4 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                {{ product.badge }}
              </span>
              <img
                :src="product.img"
                :alt="product.seoAlt"
                loading="lazy"
                class="w-full h-full max-h-[340px] object-contain rounded-lg"
              />
            </div>

            <!-- Content & Conversion CTAs -->
            <div class="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-3">
                  <span class="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold uppercase">
                    Ready to Deploy
                  </span>
                  <span class="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase">
                    {{ product.sandboxLabel }}
                  </span>
                  <span class="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-[11px] font-semibold">
                    {{ product.stackBadge }}
                  </span>
                </div>

                <h3 class="text-2xl md:text-3xl font-bold text-gray-900 font-poppins mb-2">
                  {{ product.title }}
                </h3>
                <p class="text-sm md:text-[15px] text-gray-600 leading-relaxed mb-4">
                  {{ product.longDesc }}
                </p>

                <!-- Core Highlights -->
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-gray-700 mb-6">
                  <li
                    v-for="point in product.highlights"
                    :key="point"
                    class="flex items-start gap-2"
                  >
                    <i class="bi bi-check-circle-fill text-blue-600 mt-0.5 shrink-0"></i>
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>

              <!-- Action Buttons (Live Demo(s) + All Modules Modal + Buy / Custom Inquiry) -->
              <div class="space-y-3 pt-4 border-t border-gray-100">
                <div class="flex flex-wrap gap-2.5">
                  <a
                    v-for="demoLink in product.demoLinks"
                    :key="demoLink.url"
                    :href="demoLink.url"
                    target="_blank"
                    rel="noopener"
                    class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-semibold rounded-full shadow transition"
                    :class="demoLink.primary ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'"
                  >
                    <i :class="['bi', demoLink.icon]"></i>
                    <span>{{ demoLink.name }}</span>
                  </a>

                  <button
                    type="button"
                    @click="selectedProject = product"
                    class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-xs md:text-sm font-semibold rounded-full transition cursor-pointer"
                  >
                    <i class="bi bi-list-check"></i>
                    <span>All Modules</span>
                  </button>
                </div>

                <div class="flex flex-wrap gap-2.5 text-xs">
                  <a
                    :href="product.buyWhatsappUrl"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold hover:underline"
                  >
                    <i class="bi bi-whatsapp text-sm"></i>
                    <span>{{ product.buyLabel }}</span>
                  </a>
                  <span class="text-gray-300 hidden sm:inline">|</span>
                  <a
                    :href="product.customWhatsappUrl"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-800 font-semibold hover:underline"
                  >
                    <i class="bi bi-chat-dots text-sm"></i>
                    <span>{{ product.customLabel }}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Web Applications Grid (6 Symmetrical Cards) -->
      <div
        v-if="filteredWebItems.length"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <article
          v-for="(item, index) in filteredWebItems"
          :key="index"
          class="bg-white rounded-xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
        >
          <!-- Thumbnail -->
          <div class="bg-[#0b1120] relative aspect-[16/10] flex items-center justify-center overflow-hidden">
            <img
              :src="item.img"
              :alt="item.seoAlt || item.title"
              loading="lazy"
              class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <span class="absolute top-3 right-3 bg-white/95 text-gray-800 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
              {{ item.stack }}
            </span>
          </div>

          <!-- Always-Visible Card Body -->
          <div class="p-5 flex flex-col flex-1 justify-between">
            <div>
              <h3 class="text-lg font-bold text-gray-900 font-poppins mb-1.5">
                {{ item.title }}
              </h3>
              <p class="text-xs md:text-sm text-gray-600 leading-relaxed mb-4">
                {{ item.desc }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
              <template v-if="item.links">
                <a
                  v-for="linkObj in item.links"
                  :key="linkObj.url"
                  :href="linkObj.url"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition"
                  :class="linkObj.primary ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'"
                >
                  <i :class="['bi', linkObj.icon]"></i>
                  <span>{{ linkObj.name }}</span>
                </a>
              </template>

              <template v-else>
                <a
                  :href="item.link"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold transition"
                >
                  <i class="bi bi-globe"></i>
                  <span>Live Demo</span>
                </a>
              </template>
            </div>
          </div>
        </article>
      </div>

      <!-- Bottom Custom Project Banner -->
      <div class="mt-12 bg-[#0b0f19] text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div class="text-center md:text-left">
          <h3 class="text-xl md:text-2xl font-bold font-poppins mb-1.5">
            Want to Buy a Ready System or Build Custom Software?
          </h3>
          <p class="text-gray-300 text-xs md:text-sm max-w-2xl">
            Deploy my Enterprise IMS &amp; POS ERP or Luxury Boutique E-Commerce platform on your domain with your branding, or hire me to architect a custom Laravel &amp; Nuxt.js application from scratch.
          </p>
        </div>
        <div class="flex flex-wrap justify-center gap-3 shrink-0">
          <a
            href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20would%20like%20to%20discuss%20buying%20your%20software%20or%20hiring%20you%20for%20a%20custom%20project."
            target="_blank"
            rel="noopener"
            class="px-6 py-3 bg-[#25D366] hover:bg-[#1fb857] text-white text-xs md:text-sm font-bold rounded-full shadow transition inline-flex items-center gap-2 whitespace-nowrap"
          >
            <i class="bi bi-whatsapp text-base"></i>
            <span>Discuss on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Full Module Details Modal (Supports Both ERP & Boutique E-Commerce) -->
    <div
      v-if="selectedProject"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      @click.self="selectedProject = null"
    >
      <div class="bg-white rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          @click="selectedProject = null"
          class="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 text-xl cursor-pointer"
          aria-label="Close modal"
        >
          &times;
        </button>

        <span class="inline-block bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
          {{ selectedProject.badge || 'Enterprise Software' }}
        </span>
        <h3 class="text-xl md:text-2xl font-bold text-gray-900 mb-2">
          {{ selectedProject.title }}
        </h3>
        <p class="text-sm text-gray-600 mb-5">
          {{ selectedProject.longDesc || selectedProject.desc }}
        </p>

        <h4 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Complete Modules &amp; Security Highlights:
        </h4>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs md:text-sm text-gray-700">
          <li v-for="feat in selectedProject.features" :key="feat" class="flex items-start gap-2">
            <span class="text-blue-600 font-bold">✓</span>
            <span>{{ feat }}</span>
          </li>
        </ul>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
          <div class="flex flex-wrap gap-2">
            <a
              v-for="demoLink in selectedProject.demoLinks"
              :key="demoLink.url"
              :href="demoLink.url"
              target="_blank"
              rel="noopener"
              class="px-4 py-2.5 text-xs md:text-sm font-semibold rounded-full shadow transition inline-flex items-center gap-2"
              :class="demoLink.primary ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'"
            >
              <i :class="['bi', demoLink.icon]"></i>
              <span>{{ demoLink.name }}</span>
            </a>
          </div>
          <a
            :href="selectedProject.buyWhatsappUrl"
            target="_blank"
            rel="noopener"
            class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-semibold rounded-full shadow transition inline-flex items-center gap-2"
          >
            <i class="bi bi-whatsapp"></i>
            <span>Buy or Customize on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeFilter = ref('*')
const selectedProject = ref(null)

const flagshipProducts = [
  {
    id: 'enterprise-ims-pos',
    title: 'Enterprise IMS & Barcode POS ERP',
    badge: 'Flagship ERP & POS',
    sandboxLabel: '1-Click Sandbox Demo',
    stackBadge: 'Laravel 12 • Vue 3 • Inertia • 2FA • PWA',
    longDesc:
      'A complete Multi-Branch & Single-Store Inventory Management System (IMS) and Barcode Point of Sale (POS) built with Laravel 12, Vue 3, Inertia.js, Pinia & Tailwind CSS. Engineered for wholesale distributors, retail chains, and warehouse operations.',
    seoAlt: 'Enterprise Multi-Warehouse Inventory Management System and Barcode POS ERP Software in Laravel, Inertia.js and Vue',
    img: '/assets/img/portfolio/inv.png',
    demoLinks: [
      {
        name: 'Launch Live ERP & POS Demo',
        url: 'https://inv.rullah.com/',
        icon: 'bi-box-arrow-up-right',
        primary: true,
      },
    ],
    buyLabel: 'Buy Ready License (24–72h Setup)',
    buyWhatsappUrl:
      'https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20want%20to%20buy%20and%20deploy%20the%20Enterprise%20IMS%20%26%20POS%20ERP%20software%20for%20my%20business.',
    customLabel: 'Need Custom Features / New Software?',
    customWhatsappUrl:
      'https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20saw%20your%20Enterprise%20IMS%20%26%20POS%20demo%20and%20would%20like%20to%20discuss%20a%20custom%20software%20project.',
    highlights: [
      'Multi-Branch & Single-Store Toggle',
      'FIFO / FEFO Batch Cost Accounting',
      'Fast Barcode POS & 80mm/A4 Print',
      'Physical Rack / Bin / Box Locator',
      'Bulk-to-Retail UoM Auto Conversion',
      'Installable PWA & RBAC + 2FA Security',
    ],
    features: [
      'Multi-Branch Isolation & Single-Outlet Retail Mode Toggle',
      'Multi-Warehouse Stock Control & Physical Rack/Bin/Box Locator',
      'Automated IFRS FIFO & FEFO Batch Valuation with Expiry Radar',
      'Bulk-to-Base Units of Measure (UoM) Auto Conversion (e.g., Bosta/Box to Kg/Pcs)',
      'Pinia-Powered Fast Barcode POS with Hold/Recall Queue & Cash Drawer',
      'B2B Wholesale Invoicing, Quotations & Supplier Purchase Orders (PO)',
      'Inter-Warehouse Transfers (Gate Pass PDF) & Audited Stock Adjustments',
      'Sales & Purchase Returns with Automatic Profit & Payable Adjustment',
      '80mm Thermal POS Receipts, Corporate A4 PDF Invoices & Excel Exports',
      'Product 360° Analytics, Immutable Stock Ledger & Spatie RBAC + 2FA',
    ],
  },
  {
    id: 'boutique-ecommerce',
    title: 'Luxury Boutique E-Commerce & Admin Panel',
    badge: 'Flagship E-Commerce',
    sandboxLabel: 'Live Store + Admin Sandbox',
    stackBadge: 'Laravel • Nuxt.js • 2FA • PWA',
    longDesc:
      'A decoupled, luxury-grade D2C Fashion & Boutique E-Commerce platform pairing a fast SSR Nuxt.js storefront (installable PWA) with a dark-mode Executive Admin Control Panel protected by Two-Factor Authentication (2FA) and role-based staff security.',
    seoAlt: 'Luxury Boutique E-Commerce Storefront and Dark Mode Executive Admin Panel with 2FA built with Laravel and Nuxt.js',
    img: '/assets/img/portfolio/apidemoboutique.webp',
    demoLinks: [
      {
        name: 'Live Storefront',
        url: 'https://demoboutique.rullah.com',
        icon: 'bi-globe',
        primary: true,
      },
      {
        name: 'Admin Panel',
        url: 'https://apidemoboutique.rullah.com',
        icon: 'bi-shield-lock-fill',
        primary: false,
      },
    ],
    buyLabel: 'Buy Ready Store (3–5 Days Setup)',
    buyWhatsappUrl:
      'https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20want%20to%20buy%20and%20deploy%20your%20Boutique%20E-Commerce%20Store%20%26%20Admin%20Panel%20for%20my%20brand.',
    customLabel: 'Need Custom E-Commerce Store?',
    customWhatsappUrl:
      'https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20saw%20your%20Demo%20Boutique%20e-commerce%20platform%20and%20would%20like%20to%20discuss%20a%20custom%20store.',
    highlights: [
      'Minimalist Luxury Nuxt.js Storefront (SSR)',
      'Dark-Mode Executive Admin Dashboard',
      'Two-Factor Authentication (2FA) & Staff RBAC',
      'Order Tracking, Returns & Low-Stock Alerts',
      'Built-in Customer CRM & Support Inbox',
      'Installable PWA App & PDF/Excel Exports',
    ],
    features: [
      'Decoupled Laravel REST API + SEO-Optimized Nuxt.js Luxury Storefront',
      'Two-Factor Authentication (2FA) & Granular Staff Role-Based Security',
      'Dark-Mode Executive Dashboard with Live Revenue Trends & Order KPIs',
      'Complete Catalog Matrix (Variants, Curated & Featured Collections, Brands)',
      'Sales Ledger, Pending Orders & Customer Return Request Workflow',
      'Real-Time Low Stock Alerts & Best-Selling Product Performance Tracking',
      'Built-in Customer CRM Directory & Centralized Support Ticket Inbox',
      'One-Click PDF & Excel Report Exports + Instant Ctrl+K Command Search',
      'Customer Wishlist, Order Tracking Page, Store Locator & Installable PWA',
      'No Monthly Platform Subscription Fees — Self-Hosted on Your Own Server',
    ],
  },
]

const webItems = [
  {
    title: 'Ananna Boutique',
    stack: 'Laravel • Nuxt',
    desc: 'Production fashion e-commerce store engineered for fast mobile browsing, clean checkout, and catalog management.',
    seoAlt: 'Ananna Boutique E-commerce Platform built with Laravel and Nuxt',
    category: 'web',
    img: '/assets/img/portfolio/ananna-boutique.webp',
    link: 'https://www.anannaboutique.com/',
  },
  {
    title: 'Multi-Vendor E-Commerce Marketplace',
    stack: 'Laravel',
    desc: 'Scalable multi-seller marketplace supporting vendor storefronts, commission management, and order workflows.',
    seoAlt: 'Multi-Vendor E-Commerce Marketplace Software in Laravel',
    category: 'web',
    img: '/assets/img/portfolio/mvecom.png',
    link: 'https://mvecom.rullah.com/',
  },
  {
    title: 'Online Hotel Booking System',
    stack: 'Laravel',
    desc: 'Room availability search, reservation management, and hospitality booking portal built on Laravel.',
    seoAlt: 'Online Hotel Booking System built with Laravel',
    category: 'web',
    img: '/assets/img/portfolio/hotel.png',
    link: 'https://hb.rullah.com/',
  },
  {
    title: 'Dynamic News Portal',
    stack: 'Laravel',
    desc: 'High-readability digital news publishing system with editorial categories, breaking alerts, and CMS control.',
    seoAlt: 'Laravel News Portal and Content Management System',
    category: 'web',
    img: '/assets/img/portfolio/newsportal.png',
    link: 'https://np.rullah.com/',
  },
  {
    title: 'Music Social Network',
    stack: 'Laravel • Vue',
    desc: 'Interactive audio-sharing social platform allowing artists and listeners to upload, stream, and connect.',
    seoAlt: 'Music Social Network Web Application in Vue and Laravel',
    category: 'web',
    img: '/assets/img/portfolio/msn.png',
    link: 'https://msn.rullah.com/',
  },
  {
    title: 'Short-Video Social App (TikTok Clone)',
    stack: 'Laravel • Nuxt',
    desc: 'Short-form video feed application built with a Nuxt frontend and Laravel API backend.',
    seoAlt: 'Short Video Social Media App built with Nuxt and Laravel',
    category: 'web',
    img: '/assets/img/portfolio/tiktok-clone.png',
    link: 'https://tiktok-clone.rullah.com/',
  },
]

const filteredWebItems = computed(() => {
  if (activeFilter.value === 'software') {
    return []
  }
  return webItems
})
</script>