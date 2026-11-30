<!-- File: components/Resume.vue -->
<template>
  <section id="resume" class="py-16 md:py-20 bg-white">
    <div class="container mx-auto px-4 max-w-6xl">

      <!-- Section Title -->
      <div class="text-center mb-12 md:mb-16">
        <h2 class="text-3xl md:text-4xl font-semibold font-poppins capitalize mb-3 text-gray-800 tracking-wider">
          Resume
        </h2>
        <div class="w-14 h-[3px] bg-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          7+ years of Full-Stack Laravel &amp; Nuxt.js software engineering backed by nearly 20 years of IT leadership, web management, and corporate operations.
        </p>
      </div>

      <!-- Experience & Education Grid (Experience first on mobile for higher buyer trust) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        <!-- Professional Experience -->
        <div class="order-1 md:order-2">
          <h3 class="text-xl md:text-2xl font-semibold mb-6 text-gray-800 font-poppins">
            Professional Experience
          </h3>
          <div class="border-l-[2px] border-blue-600 pl-6 relative space-y-8">
            <div v-for="(exp, index) in experience" :key="index" class="relative group">
              <span class="w-4 h-4 rounded-full bg-white absolute -left-[33px] top-1 border-2 border-blue-600 group-hover:bg-blue-600 transition-colors"></span>
              <h4 class="text-[15px] md:text-base font-bold text-gray-800 uppercase mb-1">
                {{ exp.role }}
              </h4>
              <h5 class="inline-block bg-blue-50 text-blue-700 font-semibold px-3 py-1 mb-2 text-xs md:text-sm rounded">
                {{ exp.duration }}
              </h5>
              <p class="font-medium text-[15px] md:text-base text-gray-700">
                {{ exp.company }}
              </p>
              <ul v-if="exp.tasks" class="list-none text-gray-500 mt-2 text-sm leading-relaxed space-y-1.5">
                <li v-for="task in exp.tasks" :key="task" class="flex items-start gap-2">
                  <span class="text-blue-600 font-bold">•</span>
                  <span>{{ task }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Education & Certifications -->
        <div class="order-2 md:order-1">
          <h3 class="text-xl md:text-2xl font-semibold mb-6 text-gray-800 font-poppins">
            Education &amp; Training
          </h3>
          <div class="border-l-[2px] border-blue-600 pl-6 relative space-y-8">
            <div v-for="(edu, index) in education" :key="index" class="relative group">
              <span class="w-4 h-4 rounded-full bg-white absolute -left-[33px] top-1 border-2 border-blue-600 group-hover:bg-blue-600 transition-colors"></span>
              <h4 class="text-[15px] md:text-base font-bold text-gray-800 uppercase mb-1">
                {{ edu.degree }}
              </h4>
              <h5 class="inline-block bg-blue-50 text-blue-700 font-semibold px-3 py-1 mb-2 text-xs md:text-sm rounded">
                {{ edu.year }}
              </h5>
              <p class="font-medium text-[15px] md:text-base text-gray-700">
                {{ edu.institute }}
              </p>
              <p v-if="edu.details" class="text-gray-500 mt-1.5 text-sm leading-relaxed">
                {{ edu.details }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Download CV Button -->
      <div class="mt-12 flex justify-center md:justify-end">
        <a
          href="https://docs.google.com/document/d/1vkuwd7UYP6VaBi5L5n6cZYyRk1s86EY5tFCfeuySDkQ/export?format=pdf"
          target="_blank"
          rel="noopener"
          class="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[15px] md:text-base rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
        >
          <i class="bi bi-download text-lg"></i>
          <span>Download CV (PDF)</span>
        </a>
      </div>

    </div>
  </section>
</template>

<script setup>
const education = [
  {
    degree: 'Laravel with Projects',
    year: 'April 2021',
    institute: 'Udemy, Inc',
    details: 'Built 3 real-world production apps featuring Authentication, REST APIs, and Payment Gateways.',
  },
  {
    degree: 'Facebook Marketing',
    year: 'April 2021',
    institute: 'Udemy, Inc',
    details: 'Hands-on campaign management for e-commerce sales and B2B lead generation.',
  },
  {
    degree: 'Laravel with Projects',
    year: '2020',
    institute: 'Rabbil Hasan',
  },
  {
    degree: 'Online Marketing',
    year: '2017',
    institute: 'Areful Eeslam Presents',
  },
  {
    degree: 'Database Programming using Oracle 8i',
    year: 'Jan 2004 – Jun 2004',
    institute: 'Institute of Information Technology (IIT)',
  },
  {
    degree: 'M.Com',
    year: '2002 – 2004',
    institute: 'National University | Bangladesh',
  },
  {
    degree: 'DISM',
    year: '1999 – 2001',
    institute: 'APTECH Computer Education',
  },
]

const experience = [
  {
    role: 'Senior Full-Stack Laravel & Nuxt.js Developer',
    duration: 'July 2020 – Present',
    company: 'Freelance & Independent Software Architect',
    tasks: [
      'Architected Enterprise Multi-Warehouse Inventory (IMS) & Barcode POS ERP software with FIFO/FEFO batch valuation, multi-branch isolation, and PWA support.',
      'Delivered full-stack e-commerce platforms, multi-vendor marketplaces, and custom web portals using Laravel, Nuxt.js, Inertia.js (Vue 3), and MySQL.',
      'Managed end-to-end deployment, server optimization, RBAC security, and client-specific customization.',
    ],
  },
  {
    role: 'Head of Information Technology',
    duration: 'April 2017 – June 2020',
    company: 'ACE CREATIONS LTD',
  },
  {
    role: 'Web Manager',
    duration: 'July 2014 – April 2017',
    company: "Bangladesh NGO's Network for Radio and Communications",
  },
  {
    role: 'Web Manager',
    duration: 'Nov 2011 – March 2014',
    company: 'AGNI Systems Limited',
  },
  {
    role: 'IT Manager',
    duration: 'March 2010 – October 2011',
    company: 'Getco Online Limited',
  },
  {
    role: 'Zonal Corporate Account Manager',
    duration: 'April 2007 – January 2010',
    company: 'Orascom Telecom',
  },
]
</script>