
<template>
  <div class="min-h-screen flex flex-col justify-between bg-white dark:bg-dark">
    <!-- ====== Header Section Start ====== -->
    <header class="fixed left-1/2 z-50 w-full -translate-x-1/2 bg-white dark:bg-dark">
      <div class="container">
        <div class="relative -mx-5 flex items-center justify-start">
          <!-- logo -->
          <div class="w-60 py-2 md:pt-3 lg:pt-4 px-2 flex-none">
              <a href="/#" class="block w-full">
                  <img
                    src='/img/logo-observatorio.png'
                    alt="logo"
                    class="dark:hidden w-full h-auto"
                  />
              </a>
          </div>
          
          <!-- Menú -->
          <div class="flex w-full items-center text-center justify-center">
            <div>
                <button
                  @click="toggleNavbar"
                  ref="dropdownButtonRef"
                  id="navbarToggler"
                  class="absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 desktop:hidden"
                >
                  <span class="block h-[2px] w-[30px] my-[6px] bg-body-color dark:bg-white"></span>
                  <span class="block h-[2px] w-[30px] my-[6px] bg-body-color dark:bg-white"></span>
                  <span class="block h-[2px] w-[30px] my-[6px] bg-body-color dark:bg-white"></span>
                </button>

                <nav
                  :class="{ hidden: !open }"
                  id="navbarCollapse"
                  class="absolute right-1 top-full w-full max-w-[250px] rounded-lg bg-white dark:bg-dark-2 py-5 px-5 shadow transition-all ml-2
                  desktop:static desktop:bg-transparent desktop:block desktop:w-full desktop:max-w-full desktop:shadow-none desktop:dark:bg-transparent"
                >
                  <ul class="block desktop:flex desktop:justify-start desktop:gap-x-5">
                    <template v-for="(item, index) in navLinkItems" :key="index">
                        <li class="group relative">
                            <a :href="item.href"
                              class="flex items-center py-2 text-lg font-medium text-dark dark:text-white hover:text-secondary">
                              {{ item.text }}
                              <span v-if="item.children" class="ml-1">&#x25BE;</span>
                            </a>

                            <ul
                              v-if="item.children"
                              class="absolute hidden group-hover:block bg-white dark:bg-dark-2 text-sm shadow-lg py-2 rounded-md z-50 min-w-[200px]"
                            >
                              <li
                                v-for="(child, childIndex) in item.children"
                                :key="childIndex">
                                  <a
                                    :href="child.href"
                                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-dark-3 text-dark dark:text-white"
                                  >
                                    {{ child.text }}
                                  </a>
                              </li>
                            </ul>
                        </li>
                    </template>
                  </ul>
                </nav>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Sección slider General -->
    <section class="relative">
      <Swiper
        :loop="true"
        :autoplay="{ delay: 5000 }"
        :pagination="{ clickable: true }"
        :navigation="true"
        class="w-full h-[100vh] object-cover">
        <!-- w-full h-[400px] object-cover rounded -->
        <SwiperSlide
            v-for="(slide, index) in slides"
            :key="index"
            class="relative bg-cover bg-center"
            :style="`background-image: url('${slide.image}')`"
          >
          <div class="absolute inset-0 bg-black/50 z-10"></div>

          <div
            class="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center text-white"
          >
            <h2 class="text-3xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">{{ slide.title }}</h2>
            <h3 class="text-lg md:text-2xl mb-2 font-semibold drop-shadow">{{ slide.subtitle }}</h3>
            <p class="text-base md:text-lg max-w-2xl drop-shadow-sm">{{ slide.description }}</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
    <!-- ====== Header Section End ====== -->
   
    <!-- ====== Content Slot ====== -->
    <main class="flex-grow">
      <div class="w-full py-10">
        <router-view />
      </div>
    </main>

  <!-- ====== Footer Section Start ====== -->
<footer class="bg-purple-700 text-white pt-10 pb-10">
  <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    <!-- Columna 1 -->
    <div class="w-full min-w-0 text-center md:text-left">
      <div class="flex items-center space-x-5">
        <img 
          src='/img/logo-observatorio.png' 
          alt="logo" 
          class="w-40 h-16 rounded-lg"
        />
        <div>
          <h2 class="font-bold uppercase text-lg">Gobierno Regional de Lambayeque</h2>
          <p class="text-sm mt-4">Dr. Jorge Luis Pérez Flores</p>
          <p class="text-sm">Mg. Milagros del Pilar Sanchez Vargas</p>
          <p class="text-sm">Gerenta Regional de Programas Sociales</p>
        </div>
      </div>
      <!-- redes sociales -->
      <div class="flex space-x-3 mt-4">
        <a href="#" class="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1f1f23] hover:bg-primary">
          <v-icon size="small">mdi-facebook</v-icon>
        </a>
        <a href="#" class="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1f1f23] hover:bg-primary">
          <v-icon size="small">mdi-youtube</v-icon>
        </a>
        <a href="#" class="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1f1f23] hover:bg-primary">
          <v-icon size="small">mdi-twitter</v-icon>
        </a>
        <a href="#" class="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1f1f23] hover:bg-primary">
          <v-icon size="small">mdi-whatsapp</v-icon>
        </a>
      </div>
    </div>

    <!-- Columna 2 -->
    <div class="w-full min-w-0 text-center md:text-left">
      <h4 class="font-semibold text-white mb-4">Teléfonos</h4>
      <ul class="text-sm space-y-1">
        <li><v-icon>mdi-phone</v-icon> 074-201239</li>
        <li><v-icon>mdi-phone</v-icon> 074-203756</li>
        <li><v-icon>mdi-phone</v-icon> 074-612764</li>
      </ul>

      <h4 class="font-semibold text-white mt-6 mb-2">Enlaces de interés</h4>
      <ul class="text-sm space-y-1">
        <li>Centro de Emergencia Mujer</li>
        <li>Comisarías especializadas</li>
        <li>Fiscalías a nivel nacional</li>
        <li>Poder Judicial</li>
      </ul>
    </div>

    <!-- Columna 3 -->
    <div class="w-full min-w-0 text-center md:text-left">
      <h4 class="font-semibold text-white mb-4">Correos Electrónicos</h4>
      <ul class="text-sm space-y-2">
        <li><v-icon>mdi-web</v-icon> gore@regionlambayeque.gob.pe</li>
        <li><v-icon>mdi-gmail</v-icon> observatorioviolencia@gmail.com</li>
      </ul>
      <h4 class="font-semibold text-white mt-5 mb-2">
        <v-icon>mdi-map-marker</v-icon> 
        Ubicación: Sede Central</h4>
      <p class="text-sm">
        AV. JUAN TOMIS STACK #975-KM4.5 <br>
        Carretera a Pimentel - Frente a Senati
      </p>
    </div>
  </div>
</footer>
<!-- ====== Footer Section End ====== -->
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import SwiperCore from 'swiper'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

SwiperCore.use([Pagination, Navigation, Autoplay])

const slides = [
  {
    title: 'Una región con cultura de paz',
    subtitle: 'Sistema Regional de Igualdad de Género',
    description:
      'Promovemos políticas públicas para erradicar la violencia contra las mujeres y los integrantes del grupo familiar en la región.',
    image: '/img/slider/1.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/2.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/3-IA.png'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/4.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/5.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/6.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/7.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/8.jpeg'
  },
  {
    title: 'Protección contra la violencia de género',
    subtitle: 'Observatorio Regional de la Violencia',
    description:
      'Recolectamos y analizamos información para fortalecer acciones de prevención y atención frente a la violencia de género.',
    image: '/img/slider/9.jpeg'
  },
]

const open = ref(false)
const dropdownButtonRef = ref<HTMLButtonElement | null>(null)

const toggleNavbar = () => {
  open.value = !open.value
}

const navLinkItems = ref([
  {
    text: 'Inicio',
    href: '/',
    children: [
      { text: '¿Quiénes somos?', href: '/quienes-somos' },
      { text: 'Misión y Visión', href: '/mision-vision' },
      { text: 'Directorio del Consejo Directivo', href: '/directorio-consejo' },
      { text: 'Reuniones del Consejo Directivo', href: '/reuniones-consejo' }
    ]
  },
  {
    text: 'Sistema Regional',
    href: '/sistema-regional',
    children: [
      { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
      { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    ]
  },
  {
    text: 'Marco Conceptual',
    href: '/marco-conceptual',
    // children: [
    //   { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
    //   { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    // ]
  },
  {
    text: 'Observatorio informa',
    href: '/observatorio-informa',
    // children: [
    //   { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
    //   { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    // ]
  },
  {
    text: 'Datos y Evidencias',
    href: '/datos-evidencias',
    // children: [
    //   { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
    //   { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    // ]
  },
  {
    text: 'Red de servicios',
    href: '/red-servicios',
    // children: [
    //   { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
    //   { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    // ]
  },
  {
    text: 'Normatividad',
    href: '/normatividad',
    // children: [
    //   { text: 'Comisión Multisectorial de Alto Nivel', href: '/comision-alto-nivel' },
    //   { text: 'Instancia de Concertación', href: '/instancia-concertacion' }
    // ]
  },
  {
    text: 'Repositorio',
    href: '/repositorio',
    // children: [
    //   { text: 'Estadísticas 2022', href: '/estadisticas-2022' },
    //   { text: 'Estadísticas 2023', href: '/estadisticas-2023' },
    //   { text: 'Estadísticas 2024', href: '/estadisticas-2024' },
    //   { text: 'Estadísticas 2025', href: '/estadisticas-2025' },
    // ]
  }
])

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownButtonRef.value && !dropdownButtonRef.value.contains(event.target as Node)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

</script>
