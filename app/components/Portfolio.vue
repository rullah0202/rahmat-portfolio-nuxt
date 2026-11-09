<!-- File: components/Portfolio.vue (or your Portfolio.vue path in rullah.com) -->
<template>
  <section id="portfolio" class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="text-center mb-10 md:mb-12">
        <h2 class="text-3xl md:text-4xl font-semibold font-poppins capitalize mb-3 md:mb-4 text-gray-800 tracking-wider">Portfolio & Ready Software</h2>
        <div class="w-14 h-[3px] bg-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Explore custom enterprise ERP systems, multi-warehouse inventory software, POS terminals, and full-stack web applications.
        </p>
      </div>

      <!-- Filters: All, Web, Software -->
      <div class="flex justify-center gap-5 md:gap-8 mb-8 md:mb-10 border-b pb-2 max-w-md mx-auto">
        <button 
          @click="activeFilter = '*'" 
          :class="activeFilter === '*' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >All</button>
        <button 
          @click="activeFilter = 'web'" 
          :class="activeFilter === 'web' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >Web</button>
        <button 
          @click="activeFilter = 'software'" 
          :class="activeFilter === 'software' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600'"
          class="pb-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
        >Software</button>
      </div>

      <!-- Portfolio Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
        <article 
          v-for="(item, index) in filteredItems" 
          :key="index"
          class="bg-[#0a0a0a] rounded-lg overflow-hidden shadow-md group relative aspect-[4/3] flex items-center justify-center"
        >
          <img :src="item.img" :alt="item.seoAlt || item.title" class="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110">
          
          <!-- Badge for Featured Enterprise Software -->
          <span
            v-if="item.badge"
            class="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow z-10 group-hover:opacity-0 transition-opacity"
          >
            {{ item.badge }}
          </span>

          <div class="absolute inset-0 bg-blue-600/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-4 z-20">
            <h3 class="text-lg md:text-xl font-bold mb-1.5 text-center">{{ item.title }}</h3>
            <p class="text-xs md:text-sm text-center mb-4 px-2 leading-snug">{{ item.desc }}</p>
            
            <!-- Dynamic Links & Details Button -->
            <div class="flex flex-wrap justify-center gap-2.5">
              <template v-if="item.links">
                <a 
                  v-for="linkObj in item.links" 
                  :key="linkObj.url" 
                  :href="linkObj.url" 
                  target="_blank" 
                  rel="noopener"
                  class="bg-white text-blue-600 px-3 py-1.5 md:px-4 md:py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-gray-200 transition-colors text-xs md:text-sm font-semibold shadow-sm"
                  :title="linkObj.name"
                >
                  <i :class="['bi', linkObj.icon, 'text-base']"></i> {{ linkObj.name }}
                </a>
              </template>
              
              <template v-else>
                <a :href="item.link" target="_blank" rel="noopener" class="bg-white text-blue-600 px-3.5 py-1.5 rounded-full flex items-center justify-center gap-1.5 hover:bg-gray-200 transition-colors text-xs md:text-sm font-semibold shadow-sm">
                  <i class="bi bi-globe text-base"></i> Live Demo
                </a>
              </template>

              <!-- Details Modal Trigger for SEO & Buyer Conversion -->
              <button
                v-if="item.features"
                type="button"
                @click="selectedProject = item"
                class="bg-gray-900/90 text-white border border-white/30 px-3.5 py-1.5 rounded-full flex items-center justify-center gap-1.5 hover:bg-gray-900 transition-colors text-xs md:text-sm font-semibold shadow-sm cursor-pointer"
              >
                <i class="bi bi-list-check text-base"></i> Features
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Hidden/Crawlable SEO Block for Search Engines (Googlebot indexes all product features) -->
      <div class="sr-only" aria-hidden="false">
        <h3>Enterprise Multi-Warehouse Inventory Management System (IMS) & Barcode POS ERP Software</h3>
        <p>
          Developed by Rahmat Ullah using Laravel 12, Vue 3, Inertia.js, Pinia, and Tailwind CSS. Key features include
          Multi-Warehouse Stock Control, Rack/Bin/Box Coordinate Locator, IFRS FIFO & FEFO Batch Valuation, Automatic
          Units of Measure (UoM) Conversion, Fast Barcode POS Billing Terminal with Hold/Recall Queue, B2B Wholesale
          Invoicing, Purchase Orders (PO), Sales & Purchase Returns with Automated Revenue & Profit Adjustment,
          Spatie Role-Permission (RBAC), Two-Factor Authentication (2FA), Immutable Audit Logs, and Excel/PDF Financial Reports.
        </p>
      </div>
    </div>

    <!-- Project Features & Buy Inquiry Modal -->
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
          Key Enterprise Modules & Technical Highlights:
        </h4>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs md:text-sm text-gray-700">
          <li v-for="feat in selectedProject.features" :key="feat" class="flex items-start gap-2">
            <span class="text-blue-600 font-bold">✓</span>
            <span>{{ feat }}</span>
          </li>
        </ul>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
          <a
            :href="selectedProject.link || selectedProject.links?.[0]?.url"
            target="_blank"
            rel="noopener"
            class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm font-semibold rounded-full shadow transition"
          >
            🚀 Launch Live Sandbox Demo
          </a>
          <a
            href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20am%20interested%20in%20purchasing/customizing%20the%20Enterprise%20Inventory%20%26%20POS%20ERP%20Software."
            target="_blank"
            rel="noopener"
            class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-semibold rounded-full shadow transition"
          >
            💬 Buy or Customize on WhatsApp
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

const portfolioItems = [
  { 
    title: 'Enterprise IMS & POS ERP', 
    badge: 'Flagship ERP & POS',
    desc: 'Multi-Warehouse Inventory, FIFO/FEFO Batch Accounting, Rack Locator & Fast Barcode POS (Laravel 12, Vue 3, Inertia & Pinia)', 
    longDesc: 'An international-standard Corporate Inventory Management System (IMS) and Point of Sale (POS) engineered for wholesale distributors, retail chains, and warehouse operators.',
    seoAlt: 'Enterprise Multi-Warehouse Inventory Management System and POS Software in Laravel & Vue',
    category: 'software', 
    img: '/assets/img/portfolio/inv.png', 
    link: 'https://inv.rullah.com/',
    features: [
      'Multi-Warehouse & Physical Rack/Bin/Box Coordinates',
      'Automated FIFO & FEFO Batch Cost Valuation Engine',
      'Bulk-to-Base Units of Measure (UoM) Auto Conversion',
      'Pinia-Powered Fast Barcode POS with Hold/Recall Queue',
      'B2B Wholesale Invoices & Supplier Purchase Orders (PO)',
      'Sales & Purchase Returns with Auto Profit Deduction',
      'Product 360° Analytics, Cash Drawer & Date-Range Reports',
      'Spatie RBAC Permissions, 2FA Security & Audit Trail',
    ]
  },
  { 
    title: 'Ananna Boutique', 
    desc: 'Premium Fashion E-commerce Store, Developed using Laravel, Inertia & Nuxt', 
    category: 'web', 
    img: '/assets/img/portfolio/ananna-boutique.webp', 
    link: 'https://www.anannaboutique.com/' 
  },
  { 
    title: 'Demo Boutique', 
    desc: 'Full-stack E-commerce Platform featuring dual interfaces for Customer and Admin', 
    category: 'web', 
    img: '/assets/img/portfolio/apidemoboutique.webp', 
    links: [
      { name: 'Live Demo', url: 'https://demoboutique.rullah.com', icon: 'bi-globe' },
      { name: 'Admin Panel', url: 'https://apidemoboutique.rullah.com', icon: 'bi-gear-fill' }
    ]
  },
  { title: 'POS', desc: 'Point of Sale, Developed using Laravel', category: 'software', img: '/assets/img/portfolio/pos.png', link: 'https://pos.rullah.com/' },
  { title: 'Multivendor Ecommerce', desc: 'Multivendor Ecommerce, Developed using Laravel', category: 'web', img: '/assets/img/portfolio/mvecom.png', link: 'https://mvecom.rullah.com/' },
  { title: 'Newsportal', desc: 'Newsportal, Developed using Laravel', category: 'web', img: '/assets/img/portfolio/newsportal.png', link: 'https://np.rullah.com/' },
  { title: 'Online Hotel Booking', desc: 'Online Hotel Booking, Developed using Laravel', category: 'web', img: '/assets/img/portfolio/hotel.png', link: 'https://hb.rullah.com/' },
  { title: 'Music Social Network', desc: 'Music Social Network, Developed using Vue Laravel', category: 'web', img: '/assets/img/portfolio/msn.png', link: 'https://msn.rullah.com/' },
  { title: 'Tiktok Clone', desc: 'Tiktok Clone, Developed using Nuxt Laravel', category: 'web', img: '/assets/img/portfolio/tiktok-clone.png', link: 'https://tiktok-clone.rullah.com/' }
]

const filteredItems = computed(() => {
  if (activeFilter.value === '*') {
    return portfolioItems
  }
  return portfolioItems.filter(item => item.category === activeFilter.value)
})
</script>