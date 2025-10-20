<script setup lang="ts">
  import { ref } from 'vue'
  import FAQ from '@/components/FAQ.vue'
  import { Swiper, SwiperSlide } from 'swiper/vue'
  import { Navigation, Pagination } from 'swiper/modules'

  import 'swiper/css'
  import 'swiper/css/navigation'
  import 'swiper/css/pagination'

  // variable para el slider de videos
  const swiperRef = ref<any>(null)
  
</script>

<template>
  <!-- Foto de portada -->
  <!-- <section class="max-w-4xl mx-auto mb-5 -mt-2">

    <Swiper
      :modules="[Navigation, Pagination]"
      :space-between="30"
      :slides-per-view="1"
      :pagination="{ clickable: true }"
      navigation
      class="w-full rounded-lg shadow-md">
      <SwiperSlide
        v-for="n in 3"
        :key="n">
        <img
          :src="getImagePath(n)"
          :alt="'Página ' + n"
          class="w-full h-auto rounded"
          @error="handleImageError"
        />
      </SwiperSlide>
    </Swiper>

  </section> -->

  <!-- Llamamos al componente FAQ-->
  <div>
    <FAQ />
  </div>

  <h2 class="text-4xl text-purple-700 font-semibold mb-6 text-center">Videos informativos</h2>
  <Swiper
    :modules="[Navigation, Pagination]"
    :space-between="50"
    :slides-per-view="1"
    :navigation="true"
    :pagination="{ clickable: true }"
    :loop="false"
    class="max-w-4xl mx-auto"
    @swiper="(swiper) => { if (swiperRef) swiperRef.value = swiper }">

    <SwiperSlide>
      <div class="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.youtube.com/embed/S-Mcnhr7AAk"
          title="Video 1"
          frameborder="0"
          allowfullscreen
          class="w-full h-full rounded">
        </iframe>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.youtube.com/embed/fDcB1TEalLA"
          title="Video 2"
          frameborder="0"
          allowfullscreen
          class="w-full h-full rounded"
        ></iframe>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="aspect-w-16 aspect-h-9">
        <iframe
          src="https://www.youtube.com/embed/m1vDXSFhBzU"
          title="Video 3"
          frameborder="0"
          allowfullscreen
          class="w-full h-full rounded"
        ></iframe>
      </div>
    </SwiperSlide>

  </Swiper>
  
</template>

<style scoped>
  .aspect-w-16 {
    position: relative;
    width: 100%;
    padding-bottom: 56.25%;
  }
  .aspect-w-16 iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
</style>
