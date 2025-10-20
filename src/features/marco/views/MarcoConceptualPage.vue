<template>
  <div class="bg-white dark:bg-dark text-dark dark:text-white overflow-hidden">

    <section class="container mx-auto py-2 px-6">
      <div class="flex justify-center items-center mb-5 gap-5">
        <h2 class="text-3xl font-bold text-purple-600">Conceptos, Definiciones y Tipos de Violencia</h2> 
        <!-- Icono para descargar documento -->
        <a href="/archivos/docs_marco/MARCO-CONCEPTUAL-PREVENCION-VIOLENCIA.pdf"
          download
          class="inline-flex items-center px-4 py-2 text-sm font-semibold 
          bg-purple-600 text-white rounded hover:bg-purple-700 transition"
        >
        <v-icon>mdi-download</v-icon> DESCARGAR MARCO CONCEPTUAL 
        </a>
      </div>

      <Swiper
        :modules="[Navigation, Pagination]"
        :space-between="30"
        :slides-per-view="1"
        :pagination="{ clickable: true }"
        navigation
        class="w-full max-w-3xl mx-auto rounded-lg shadow-md border"
      >
        <SwiperSlide
          v-for="r in 3"
          :key="r">
          <img
            :src="rutaImages(r)"
            :alt="'Página ' + r"
            class="w-full h-auto rounded"
            @error="handleImageError"
          />
        </SwiperSlide>
      </Swiper>
    </section>

    <section class="container mx-auto py-10 px-6 gap-5">
      <div class="flex justify-center items-center mb-5 gap-5">
        <h2 class="text-3xl font-bold text-purple-600">Modalidades de Violencia</h2>
        <!-- Icono para descargar documento -->
        <a href="/archivos/docs_marco/MODALIDADES-DE-VIOLENCIA-OBSERVATORIO.pdf"
          download
          class="inline-flex items-center px-4 py-2 text-sm font-semibold 
          bg-purple-600 text-white rounded hover:bg-purple-700 transition"
        >
        <v-icon>mdi-download</v-icon> DESCARGAR MODALIDADES DE VIOLENCIA 
        </a>
      </div>

      <Swiper
        :modules="[Navigation, Pagination]"
        :space-between="30"
        :slides-per-view="1"
        :pagination="{ clickable: true }"
        navigation
        class="w-full max-w-3xl mx-auto rounded-lg shadow-md border"
      >
        <SwiperSlide
          v-for="n in 12"
          :key="n"
        >
          <img
            :src="getImagePath(n)"
            :alt="'Página ' + n"
            class="w-full h-auto rounded"
            @error="handleImageError"
          />
        </SwiperSlide>
      </Swiper>
    </section>

  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const getImagePath = (n: number) => `/img/modalidadesviolencia/${n}.png`
const rutaImages = (r: number) => `/img/tiposdeviolencia/${r}.png`

// const conceptos = [
//   {
//     titulo: 'Violencia contra las mujeres',
//     descripcion: `La Ley N° 30364 define la violencia contra las mujeres como “cualquier acción o conducta que les causa muerte, daño o sufrimiento físico, sexual o psicológico por su condición de tales...”
//     Se entiende por violencia:
//     1. En la familia o relaciones personales.
//     2. En la comunidad (abuso sexual, trata, acoso, etc.).
//     3. Tolerada o cometida por agentes del Estado.`,
//     img: ''
//   },
//   {
//     titulo: 'Violencia contra integrantes del grupo familiar',
//     descripcion: `Se produce en relaciones de responsabilidad, confianza o poder, y genera daño físico, sexual o psicológico por parte de un miembro del grupo familiar a otro.`,
//     img: ''
//   },
//   {
//     titulo: 'Violencia de género',
//     descripcion: `Conductas basadas en desigualdades y discriminación que causan daño a personas por razones de género. Afecta especialmente a mujeres y personas LGTBI con roles femeninos en la sociedad.`,
//     img: ''
//   }
// ]

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/img/no-image.png'
}
</script>
