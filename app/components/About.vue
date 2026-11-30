<!-- File: components/About.vue -->
<template>
  <section id="about" class="py-16 md:py-20 bg-white">
    <div class="container mx-auto px-4 max-w-6xl">
      <div class="bg-white shadow-[0_0_25px_rgba(0,0,0,0.06)] p-6 md:p-10 rounded-2xl border border-gray-100">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

          <!-- Left Column: Profile & Core Tech Stack -->
          <div class="lg:col-span-5">
            <div class="flex flex-col sm:flex-row gap-5 mb-8 items-center sm:items-start">
              <div class="w-36 sm:w-32 shrink-0">
                <img
                  src="/assets/img/profile-img.webp"
                  alt="Rahmat Ullah - Senior Full-Stack Laravel & Nuxt.js Developer"
                  class="w-full rounded-xl shadow-sm object-cover border border-gray-100"
                />
              </div>
              <div class="space-y-2.5 text-sm md:text-[15px] text-center sm:text-left">
                <p>
                  <strong class="text-gray-900">Name: </strong>
                  <span class="text-gray-600">Rahmat Ullah</span>
                </p>
                <p>
                  <strong class="text-gray-900">Role: </strong>
                  <span class="text-gray-600">Senior Full-Stack Laravel &amp; Nuxt.js Developer</span>
                </p>
                <p>
                  <strong class="text-gray-900">Email: </strong>
                  <a href="mailto:rullah0202@gmail.com" class="text-blue-600 hover:underline break-all">
                    rullah0202@gmail.com
                  </a>
                </p>
                <p>
                  <strong class="text-gray-900">Phone: </strong>
                  <a href="tel:+8801915810202" class="text-gray-600 hover:text-blue-600 transition-colors">
                    +880 1915-810202
                  </a>
                </p>
              </div>
            </div>

            <!-- Categorized Senior Tech Stack Badges -->
            <div class="space-y-4">
              <h3 class="font-bold text-base text-gray-900 font-poppins flex items-center gap-2">
                <i class="bi bi-layers text-blue-600"></i>
                <span>Core Technical Stack</span>
              </h3>

              <div v-for="group in skillGroups" :key="group.label">
                <p class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  {{ group.label }}
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="skill in group.items"
                    :key="skill"
                    class="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Bio & Career Highlights -->
          <div class="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 class="text-2xl md:text-3xl font-semibold font-poppins mb-6 text-gray-900 relative pb-3">
                About Me
                <span class="absolute bottom-0 left-0 w-16 h-[3px] bg-blue-600"></span>
              </h2>

              <p class="text-gray-600 leading-relaxed mb-4 text-[15px] md:text-base">
                I am a <strong class="text-gray-800">Senior Full-Stack Laravel &amp; Nuxt.js Developer with 7+ years of hands-on software engineering experience</strong>, backed by <strong class="text-gray-800">nearly 20 years of professional experience across IT management, telecom, web operations, and corporate technology leadership</strong>.
              </p>

              <p class="text-gray-600 leading-relaxed mb-4 text-[15px] md:text-base">
                Because I have worked both as a hands-on developer and as a former Head of IT and Web Manager, I don't just write code—I understand real business operations, inventory control, financial accuracy, and scalable architecture. I specialize in <strong class="text-gray-800">Laravel, Nuxt.js, Inertia.js (Vue 3), Pinia, Tailwind CSS, and MySQL</strong>.
              </p>

              <p class="text-gray-600 leading-relaxed text-[15px] md:text-base">
                My core strength lies in complete <strong class="text-gray-800">end-to-end delivery</strong>—whether you want to deploy and customize my ready-made <strong class="text-gray-800">Enterprise Inventory &amp; POS ERP</strong> on your server, or build a fast, secure web application from the ground up for your business.
              </p>
            </div>

            <!-- Credibility Highlight Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100">
              <div class="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center sm:text-left">
                <div class="text-2xl font-bold text-blue-600 font-poppins">7+ Years</div>
                <div class="text-xs font-medium text-gray-600 mt-0.5">Laravel, Nuxt.js &amp; Inertia.js</div>
              </div>
              <div class="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center sm:text-left">
                <div class="text-2xl font-bold text-blue-600 font-poppins">~20 Years</div>
                <div class="text-xs font-medium text-gray-600 mt-0.5">IT, Web &amp; Cross-Sector Experience</div>
              </div>
              <div class="p-4 rounded-xl bg-gray-50 border border-gray-100 text-center sm:text-left">
                <div class="text-2xl font-bold text-blue-600 font-poppins">End-to-End</div>
                <div class="text-xs font-medium text-gray-600 mt-0.5">Ready ERP Sales &amp; Custom Builds</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skillGroups = [
  {
    label: 'Backend & Architecture',
    items: ['PHP 8.x', 'Laravel 12', 'MySQL', 'REST API', 'Spatie RBAC', 'FIFO/FEFO Accounting'],
  },
  {
    label: 'Frontend & UI',
    items: ['Nuxt.js', 'Inertia.js', 'Vue 3', 'Pinia', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap 5', 'PWA'],
  },
  {
    label: 'Specialized Solutions',
    items: ['Multi-Warehouse IMS', 'Barcode POS', 'B2B ERP', 'Multi-Vendor E-Commerce'],
  },
]
</script>