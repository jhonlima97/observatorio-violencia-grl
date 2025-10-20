<script setup lang="ts"> 
import { ref } from 'vue'

interface Reunion {
  fecha: string
  tema: string
}

const reuniones = ref<Reunion[]>([
  {
    fecha: '10/05/2025',
    tema: 'Plan estratégico', 
  },
  {
    fecha: '22/06/2025',
    tema: 'Evaluación anual de políticas públicas', 
  },
  {
    fecha: '15/07/2025',
    tema: 'Revisión de presupuesto regional', 
  }
])
</script>

<template>
  <section class="bg-white dark:bg-dark py-16 px-4 lg:px-10">
    <div class="max-w-7xl mx-auto">
 
      <div class="mb-10">
        <h1 class="text-3xl font-bold text-purple-700 dark:text-white mb-4">
          Reuniones del Consejo Directivo
        </h1>
        <!-- <p class="text-gray-700 dark:text-gray-300">
          Aquí podrás consultar el histórico de reuniones realizadas por el consejo.
        </p> -->
      </div>

    
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
       
        <div class="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div
            v-for="(reunion, index) in reuniones"
            :key="index"
            class="bg-white dark:bg-dark-2 shadow-md rounded-lg p-6 border border-gray-200 dark:border-gray-700 flex flex-col justify-between transform transition duration-300 hover:scale-105 hover:shadow-xl hover:border-purple-600"
          >
            <div class="flex items-start gap-4">
              <div class="text-purple-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 dark:text-white">{{ reunion.tema }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {{ reunion.fecha }}
                </p>
              </div>
            </div> 
          </div>
        </div>

    
        <div class="flex justify-center lg:justify-end">
          <img
            src="/img/home/avatar-reuniones.png"
            alt="Consejo Directivo"
            class="w-full max-w-xs lg:max-w-sm rounded-lg"
          />
        </div>
      </div>
    </div>
  </section>
</template>
