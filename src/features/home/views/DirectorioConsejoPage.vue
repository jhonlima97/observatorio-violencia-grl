<script setup lang="ts">
import { ref } from 'vue'

 
const integrantes = ref([
  'El Gobierno Regional, quien la preside. Este cargo es indelegable, bajo responsabilidad.',
  'La Dirección Regional de Educación.',
  'La Dirección de la Oficina Presupuestal de Planificación de los gobiernos regionales.',
  'La Dirección o Gerencia Regional de Salud, o las que hagan sus veces.',
  'La Jefatura Policial de mayor grado que preste servicios en la jurisdicción del Gobierno Regional.',
  'La Corte Superior de Justicia de la jurisdicción.',
  'La Junta de Fiscales del Ministerio Público.',
  'Tres Municipalidades de las provincias de la región que cuenten con el mayor número de electoras y electores.',
  'Dos representantes cuya designación la realiza el Programa Nacional AURORA del Ministerio de la Mujer y Poblaciones Vulnerables.',
  'Hasta tres asociaciones u organizaciones no gubernamentales involucradas en lucha contra la violencia hacia la mujer e integrantes del grupo familiar de la región.',
  'Las Direcciones Distritales de Defensa Pública del Ministerio de Justicia y Derechos Humanos.',
  'La Oficina Defensorial de la Región.',
  'Hasta dos representantes de instituciones y organizaciones representativas de los pueblos indígenas u originarios en su ámbito de competencia, si los hubiera.'
])
</script>

<template>
  <section class="bg-white dark:bg-dark py-16 px-4 lg:px-10">
    <div class="max-w-6xl mx-auto">
     
      <div class="mb-8 border-l-4 border-purple-600 pl-5">
        <h2 class="text-2xl font-bold text-purple-700 dark:text-white">
          Integrantes de la Instancia Regional de Concertación
        </h2>
      </div>
       
      <div class="bg-white dark:bg-dark-2 shadow-lg rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <ul class="space-y-4">
          <!-- Listos todos los integrantes -->
          <li
            v-for="(item, index) in integrantes"
            :key="index"
            class="text-gray-800 dark:text-gray-300 flex text-base"
          >
            <span class="bg-purple-600 mr-3 mt-2 flex h-2 w-2 min-w-[8px] rounded-full"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>

 
      <div class="mt-12 flex justify-center">
        <img
          src="/img/home/directorio_or.jpg"
          alt="Directorio Consejo"
          class="rounded-lg shadow-md max-w-full md:max-w-2xl"
        />
      </div>
    </div>
  </section>
</template>
