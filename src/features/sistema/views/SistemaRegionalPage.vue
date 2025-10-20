<template>
  <section class="container mx-auto px-4">
    <h4 class="text-4xl text-center font-semibold text-purple-600 mb-3">
      Sistema Nacional para la Prevención, Sanción y Erradicación de la Violencia
    </h4>
    <div class="flex flex-col lg:flex-row items-center gap-6 mb-16">
      <div class="flex-shrink-0 w-full lg:w-1/3">
          <img
            :src="portadaLey"
            alt="Ley 30364"
            class="rounded shadow-md w-[180px] mx-auto"
          />
      </div>
      <div class="w-full lg:w-2/3"> 
        <p class="text-gray-700 dark:text-gray-300">
          La ley N° 30364 crea el Sistema Nacional para la Prevención, Sanción y Erradicación de la Violencia contra las Mujeres y los Integrantes del Grupo Familiar como un sistema funcional con el fin de erradicar dicha violencia (Artículo 33).
        </p>
      </div>
    </div>
    <div class="flex justify-center items-center mb-5 gap-5">
      <h3 class="text-3xl font-bold text-center text-purple-600 dark:text-white">1. Objetivos del Sistema</h3>
      <!-- Icono para descargar documento -->
      <a href="/archivos/docs_sistema/SISTEMA REGIONAL.pdf"
        download
        class="inline-flex items-center px-4 py-2 text-sm font-semibold 
        bg-purple-600 text-white rounded hover:bg-purple-700 transition"
      >
      <v-icon>mdi-download</v-icon> DESCARGAR DOCUMENTO COMPLETO 
      </a>
    </div>
    
    <Swiper
        :modules="[Navigation, Pagination]"
        :space-between="30"
        :slides-per-view="1"
        :pagination="{ clickable: true }"
        navigation
        class="w-full max-w-3xl mx-auto rounded-lg shadow-md border">
        <SwiperSlide
          v-for="n in 2"
          :key="n">
          <img
            :src="getImagePath(n)"
            :alt="'Página ' + n"
            class="w-full h-auto rounded"
            @error="handleImageError"
          />
        </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup lang="ts">
  import portadaLey from '@/assets/img/caratula-ley-30364-227x300.jpg'

  import { Swiper, SwiperSlide } from 'swiper/vue'
  import { Navigation, Pagination } from 'swiper/modules'
  import 'swiper/css'
  import 'swiper/css/navigation'
  import 'swiper/css/pagination'

  // Imagenes desde la carpeta public
  const getImagePath = (n: number) => `/img/sistemaregional/${n}.png`

  const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/img/no-image.png'
  }

</script>
