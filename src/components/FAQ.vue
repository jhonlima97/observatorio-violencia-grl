<template>
  <section class="container mx-auto">
    <div>
      <div class="text-center mb-12">
        <span class="text-lg font-semibold text-purple-700">Preguntas Frecuentes</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-dark dark:text-white mt-2">¿Tienes dudas? Aquí las resolvemos</h2>
      </div>
      <div class="flex flex-wrap -mx-4">
        <div class="w-full px-4 lg:w-1/2" v-for="faq in oddFaqs" :key="faq.id">
          <div class="mb-6 p-6 bg-white dark:bg-dark-2 rounded-lg shadow">
            <button class="flex w-full text-left" @click="handleToggle(faq.id)">
              <div class="mr-4 w-10 h-10 flex items-center justify-center bg-purple-700/10 text-purple-700 rounded-full">
                <svg :class="{ 'rotate-180': activeFaq === faq.id }" class="transition-transform" width="17" height="10" viewBox="0 0 17 10">
                  <path d="M1 1l8 8 8-8" stroke="currentColor" stroke-width="2" fill="none" />
                </svg>
              </div>
              <h4 class="text-lg font-medium text-dark dark:text-white">{{ faq.header }}</h4>
            </button>
            <div v-show="activeFaq === faq.id" class="mt-3 pl-14 text-body-color dark:text-dark-6">
              {{ faq.text }}
            </div>
          </div>
        </div>

        <div class="w-full px-4 lg:w-1/2" v-for="faq in evenFaqs" :key="faq.id">
          <div class="mb-6 p-6 bg-white dark:bg-dark-2 rounded-lg shadow">
            <button class="flex w-full text-left" @click="handleToggle(faq.id)">
              <div class="mr-4 w-10 h-10 flex items-center justify-center bg-purple-700/10 text-purple-700 rounded-full">
                <svg :class="{ 'rotate-180': activeFaq === faq.id }" class="transition-transform" width="17" height="10" viewBox="0 0 17 10">
                  <path d="M1 1l8 8 8-8" stroke="currentColor" stroke-width="2" fill="none" />
                </svg>
              </div>
              <h4 class="text-lg font-medium text-dark dark:text-white">{{ faq.header }}</h4>
            </button>
            <div v-show="activeFaq === faq.id" class="mt-3 pl-14 text-body-color dark:text-dark-6">
              {{ faq.text }}
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Define the FAQ interface
interface FAQ {
  id: number
  header: string
  text: string
}

const faqs = ref<FAQ[]>([
  {
    id: 1,
    header: '¿Qué información ofrece el Observatorio?',
    text: 'El Observatorio le ofrece información relacionada con los diferentes tipos y modalidades de violencia hacia las mujeres e integrantes del grupo familiar, por ejemplo: datos estadísticos, indicadores, legislación, los servicios que presta el Estado a las víctimas, informes institucionales, articulación interinstitucional y buenas prácticas que realiza tanto la sociedad civil como el Estado.'
  },
  {
    id: 2,
    header: '¿Cómo puedo acceder a la información?',
    text: 'Usted puede acceder a la información a las distintas áreas temáticas, a través de la web.'
  },
  {
    id: 3,
    header: '¿Qué tipo de información voy a encontrar en el Observatorio?',
    text: 'En el Observatorio encontrará información compatible con el seguimiento a la Ley Nº 30364 (Ley para prevenir, sancionar y erradicar la violencia contra las mujeres y los integrantes del grupo familiar), la Política Nacional de Igualdad de Género (PNIG), entre otros instrumentos y mecanismos de gestión pública; así como seguimiento a los compromisos internacionales asumidos por el Estado Peruano, los cuales muestran de manera sintética y comparativa los avances y desafíos encontrados por las diferentes entidades en la lucha contra la violencia. Así también encontrará datos estadísticos, artículos y notas informativas que abordan el tema.'
  },
  {
    id: 4,
    header: '¿Qué tipos de información alimentan al Observatorio?',
    text: 'En el Observatorio encontrará información compatible con el seguimiento a la Ley Nº 30364 (Ley para prevenir, sancionar y erradicar la violencia contra las mujeres y los integrantes del grupo familiar), la Política Nacional de Igualdad de Género (PNIG), entre otros instrumentos y mecanismos de gestión pública; así como seguimiento a los compromisos internacionales asumidos por el Estado Peruano, los cuales muestran de manera sintética y comparativa los avances y desafíos encontrados por las diferentes entidades en la lucha contra la violencia. Así también encontrará datos estadísticos, artículos y notas informativas que abordan el tema.'
  },
  {
    id: 5,
    header: '¿Qué información proporciona el Observatorio?',
    text: 'Datos estadísticos sobre indicadores de actividades. El observatorio se orienta a recopilar datos que muestren resultados e impacto en las políticas públicas. Datos estadísticos actualizados al último mes. El Observatorio reporta anualmente estadísticas de base de datos cerradas.',
  },
  {
    id: 6,
    header: '¿Para qué me sirve la información que encuentro en el Observatorio?',
    text: 'Datos estadísticos sobre indicadores de actividades. El observatorio se orienta a recopilar datos que muestren resultados e impacto en las políticas públicas. Datos estadísticos actualizados al último mes. El Observatorio reporta anualmente estadísticas de base de datos cerradas.'
  }
])

const activeFaq = ref<number | null>(null)
const oddFaqs = computed(() => faqs.value.filter((faq) => faq.id % 2 !== 0))
const evenFaqs = computed(() => faqs.value.filter((faq) => faq.id % 2 === 0))

const handleToggle = (faqId: number) => {
  activeFaq.value = activeFaq.value === faqId ? null : faqId
}
</script>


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
