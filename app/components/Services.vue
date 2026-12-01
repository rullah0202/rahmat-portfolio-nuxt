<!-- File: components/Services.vue -->
<template>
  <section id="services" class="py-16 md:py-24 bg-gray-50">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="text-center mb-12 md:mb-16">
        <h2 class="text-3xl md:text-4xl font-semibold font-poppins capitalize mb-3 text-gray-800 tracking-wider">
          Services
        </h2>
        <div class="w-14 h-[3px] bg-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Whether you need a ready-to-launch ERP, POS, or Luxury E-Commerce platform—or a custom web application built from scratch—I deliver end-to-end production solutions.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <!-- Service 1: Ready Software Sales & Setup -->
        <div class="bg-white p-7 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group border border-blue-100 flex flex-col justify-between">
          <div>
            <div class="w-16 h-16 md:w-20 md:h-20 mx-auto border-4 border-blue-600/20 rounded-full flex items-center justify-center mb-5 group-hover:border-blue-600 transition-colors duration-300">
              <i class="bi bi-box-seam text-2xl md:text-3xl text-blue-600"></i>
            </div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider mb-3">
              Fast 24–72h Launch
            </span>
            <h3 class="text-lg md:text-xl font-bold mb-3 text-gray-900 font-poppins">
              Ready ERP, POS &amp; E-Commerce
            </h3>
            <p class="text-sm md:text-[15px] text-gray-600 leading-relaxed mb-6">
              Deploy my proven Enterprise IMS &amp; Barcode POS ERP or Luxury Boutique E-Commerce (with 2FA Admin Panel) directly on your domain &amp; server—complete with your branding and workflow setup.
            </p>
          </div>
          <a
            href="#portfolio"
            class="inline-flex items-center justify-center gap-1.5 text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:underline"
          >
            <span>Try Live Demos</span>
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>

        <!-- Service 2: Custom ERP & Business Software -->
        <div class="bg-white p-7 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group border border-gray-100 flex flex-col justify-between">
          <div>
            <div class="w-16 h-16 md:w-20 md:h-20 mx-auto border-4 border-blue-600/20 rounded-full flex items-center justify-center mb-5 group-hover:border-blue-600 transition-colors duration-300">
              <i class="bi bi-terminal text-2xl md:text-3xl text-blue-600"></i>
            </div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold uppercase tracking-wider mb-3">
              Tailored Architecture
            </span>
            <h3 class="text-lg md:text-xl font-bold mb-3 text-gray-900 font-poppins">
              Custom ERP, Inventory &amp; POS
            </h3>
            <p class="text-sm md:text-[15px] text-gray-600 leading-relaxed mb-6">
              Move beyond spreadsheets. I architect custom Multi-Warehouse Inventory Systems, FIFO/FEFO batch accounting, B2B invoicing, and role-based business software tailored to your operations.
            </p>
          </div>
          <a
            href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20need%20custom%20ERP/Inventory/POS%20software%20for%20my%20business."
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center gap-1.5 text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:underline"
          >
            <span>Request Custom Quote</span>
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>

        <!-- Service 3: Full-Stack Web & E-Commerce -->
        <div class="bg-white p-7 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group border border-gray-100 flex flex-col justify-between">
          <div>
            <div class="w-16 h-16 md:w-20 md:h-20 mx-auto border-4 border-blue-600/20 rounded-full flex items-center justify-center mb-5 group-hover:border-blue-600 transition-colors duration-300">
              <i class="bi bi-code-slash text-2xl md:text-3xl text-blue-600"></i>
            </div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[11px] font-bold uppercase tracking-wider mb-3">
              Laravel • Nuxt.js • 2FA Security
            </span>
            <h3 class="text-lg md:text-xl font-bold mb-3 text-gray-900 font-poppins">
              Full-Stack Web &amp; E-Commerce
            </h3>
            <p class="text-sm md:text-[15px] text-gray-600 leading-relaxed mb-6">
              Building fast, SEO-friendly SSR web applications, luxury D2C storefronts, multi-vendor marketplaces, REST APIs, and PWA stores secured with RBAC &amp; Two-Factor Authentication (2FA).
            </p>
          </div>
          <a
            href="https://wa.me/8801915810202?text=Hi%20Rahmat%20Ullah,%20I%20would%20like%20to%20discuss%20a%20custom%20web%20or%20e-commerce%20project."
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center gap-1.5 text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:underline"
          >
            <span>Discuss Your Web App</span>
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>