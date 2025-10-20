<template>
  <section class="container mx-auto px-4">
    <h3 class="text-4xl font-bold text-center text-purple-600 dark:text-white mb-5">1. Instancia de Concertación</h3>
 
    <div class="flex flex-col lg:flex-row items-center gap-6 mb-10">
      <div class="w-full lg:w-1/3">
        <img src="/img/sistemaregional/instancia-concertacion.jpg" alt="Instancia Regional" class="rounded shadow-md w-full" />
      </div>
      <div class="w-full lg:w-2/3">
        <p class="text-gray-700 dark:text-gray-300 text-justify">
          Es un componente del Sistema Nacional para la Prevención, Sanción y Erradicación de la Violencia contra las Mujeres y los Integrantes del Grupo Familiar, promovidas por la Ley N°30364, en la región, provincia y distrito.<br><br>
          Coordina y articula acciones con las instituciones del Estado y la sociedad civil, las políticas, planes, programas, acciones y presupuesto para prevención, atención, protección y recuperación de las víctimas de violencia. Se ha creado con Ordenanza Regional # 026-2017-GR.LAMB/CR.
        </p>        
        <a href="/archivos/docs_sistema/ORDENANZA REGIONAL LAMBAYEQUE.pdf"
          download
          class="mt-6 inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded shadow hover:bg-purple-700 transition"
        >
          <v-icon>mdi-download</v-icon> Descargar Ordenanza Regional
        </a>
      </div>
    </div>
    <br>

    <!-- DOCUMENTOS PDF-->
    <h3 class="text-4xl font-bold text-center text-purple-600 dark:text-white mb-5">2. Documentos Informativos </h3>
    <div class="grid md:grid-cols-2 gap-6 mb-12">
      <div
        v-for="(doc, index) in documentos"
        :key="index"
        class="bg-white dark:bg-dark-2 p-6 rounded-lg shadow-md border border-transparent hover:border-purple-500 transition"
      >
        <p class="text-dark dark:text-white font-medium mb-3">{{ doc.titulo }}</p>
        <a :href="doc.link" download 
        class="text-red-600 flex items-center gap-2 hover:underline">
          <v-icon>mdi-download</v-icon> Descargar PDF
        </a>
      </div>
    </div>   

    <div class="flex justify-center items-center mb-5 gap-5">
      <h3 class="text-4xl font-bold text-center text-purple-600 dark:text-white">3. Instancia Regional de Concertación</h3>
      <!-- Icono para descargar documento -->
      <a href="/archivos/docs_sistema/Ordenanza de la Instancia regional de Concertacion.pdf"
        download
        class="inline-flex items-center px-4 py-2 text-sm font-semibold 
        bg-purple-600 text-white rounded hover:bg-purple-700 transition"
      >
      <v-icon>mdi-download</v-icon> DESCARGAR DOCUMENTO COMPLETO 
      </a>
    </div>
    <!-- foto N° 4 -->
      <div class="mt-10 flex justify-center">
        <img
          src="/img/sistemaregional/4.png"
          alt="Foto N° 4"
          title="Instancia Regional de Concertación"
          class="shadow-md max-w-full md:max-w-2xl rounded border"/>
      </div>
  </section>
</template>

<script setup lang="ts">
  const documentos = [
    {
      titulo: 'Ordenanza Regional de creación de la Instancia Regional - ORDENANZA REGIONAL',
      link: '/archivos/docs_sistema/Ordenanza de la Instancia regional de Concertacion.pdf'
    },
    {
      titulo: 'Plan de Trabajo 2025 Del IRC',
      link: '/archivos/docs_sistema/PLAN DE TRABAJO-OBSERVATORIO REGIONAL LAMBAYEQUE-DUSTIN COELLO.pdf'
    },
    {
      titulo: 'Ordenanza Regional Lambayeque N° 000011-2021-GR.LAMB/CR, Ordenanza regional que crea el observatorio regional.',
      link: '/archivos/docs_sistema/ORDENANZA REGIONAL LAMBAYEQUE.pdf'
    },
    {
      titulo: 'Reglamento Interno Observatorio Regional.',
      link: '/archivos/docs_sistema/Reglamento interno del Observatorio Regional-Dustin.pdf'
    },
    {
      titulo: 'Plan Anual de Trabajo del Observatorio regional.',
      link: '/archivos/docs_sistema/SISTEMA REGIONAL DEL OBSERVATORIO LAMBAYEQUE.pdf'
    }
  ]
</script>

