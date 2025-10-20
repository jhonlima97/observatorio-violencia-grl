<template>
  <div class="bg-white dark:bg-dark text-dark dark:text-white overflow-hidden">
    <section class="mx-auto px-5">
      <h3 class="text-3xl font-bold text-center text-purple-600 dark:text-white mb-6"> Reportes de Datos y Evidencias </h3>
      <!-- 1: GRAFICOS CON GRILLA -->
      <!-- <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div v-for="(reporte, index) in reportsBI" :key="index"           
          class="border rounded p-5 transition-shadow hover:shadow-lg">
          <h4 class="text-center text-lg font-semibold text-purple-700 dark:text-white mb-2">
            {{ reporte.titulo }}
          </h4>
          <iframe
            :src="reporte.link"
            width="100%"
            height="600"
            frameborder="0"
            allowfullscreen="true"
            class="rounded border border-gray-300 dark:border-gray-600"
          ></iframe>          
        </div>
      </div> -->

      <!-- 4: CON Vuetify -->
      <v-container class="border-2">
        <v-card>
          <v-tabs v-model="activeTab" background-color="purple" dark>
            <v-tab
              v-for="(reporte, index) in reportsBI"
              :key="index"
              :value="index" >
            <b>
              <v-icon>mdi-eye</v-icon> {{ `Reporte ${index + 1}` }}
            </b>
              
            </v-tab>
          </v-tabs>

          <v-window v-model="activeTab">
            <v-window-item
              v-for="(reporte, index) in reportsBI"
              :key="index"
              :value="index" >
              <v-card flat>
                <v-card-title 
                class="text-center text-lg font-semibold text-purple-700 dark:text-white mb-2">
                  {{ reporte.titulo }}
                </v-card-title>

                <v-card-text>
                  <div v-if="reporte.link">
                    <iframe
                      :src="reporte.link"
                      width="100%"
                      height="700"
                      frameborder="0"
                      allowfullscreen
                      class="rounded"
                    ></iframe>
                  </div>
                  <div v-else class="text-center text-gray-500 dark:text-gray-400">
                    <b>No hay gráfico BI disponible para este reporte!!!</b>
                  </div>
                </v-card-text>
              </v-card>
            </v-window-item>

          </v-window>
        </v-card>
      </v-container>

    </section>
  </div>  
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  const activeTab = ref(0)

  interface ReportsPBI {
    titulo: string
    link: string
  }

  const reportsBI = ref<ReportsPBI[]>([
    {
      titulo: 'NÚMERO DE DELITOS DE VIOLENCIA POR AÑO - ENDES 2024-INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiMmNlZjRjYjItN2VlMi00NDI2LWFkZDItMzA0N2JmNzUzY2ExIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'REPORTE DE VIOLENCIA EJERCIDA ALGUNA VEZ - ENDES 2024 - INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiZGM1NDgzMjEtNGZmMS00YmIyLTlhOTUtMjg4ZjMzYTlhZjY5IiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'VIOLENCIA CONTRA LA MUJER ÚLTIMOS 12 MESES - ENDES 2024 - INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiMjUwNzg5MjYtZmMxZC00NzM3LTg5NDgtOWI0MGI4NWE5Y2NhIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'VIOLENCIA EJERCIDA POR EL ESPOSO/A COMPAÑERO/A - ENDES 2024 - INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiYzk3NjI2MmQtMmZiYy00MjcwLWI5NDctZGYxMTUyM2FjMzI1IiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'SOLICITUD DE AYUDA Y DENUNCIA DEL MALTRATO - ENDES 2024 - INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiZGUyYzcwNmMtYjBlNC00MzcxLTlmOWEtYWFkNzA1MzE5NzQ4IiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'VIOLENCIA EJERCIDA CONTRA NIÑOS DE 1 a 5 AÑOS - ENDES 2024 - INEI',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiOTMxOGYwYmUtMDU1OC00ZmE2LTg3YTctODY3YTlkMzIyN2QxIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'INDICADORES DE UNIDAD DE PROTECCIÓN ESPECIAL - UPE',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiYzgzOWY1MzctYmU0My00Yzc1LTgyMTctYWE0ODVlMjhlNmNiIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'LISTA DE INDICADORES WARMIÑAN',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiNzVmZmVmM2QtNjViOS00Yzk2LTg1NDQtMjFlM2E0MGEwMmMzIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'LISTA DE INDICADORES DE LA POLICIA NACIONAL',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiMDVkYWE3NWEtMzNkOC00NDY2LTg3YjQtYzUyOTdhNDRjYjk2IiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'LISTA DE INDICADORES DEL PODER JUDICIAL',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiOTVmNmI2YjYtNGZhYS00NTg3LWE0ZjItY2RhMmFhNDIyNjRhIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    {
      titulo: 'REPORTE SOBRE INDICADORES DE SALUD',
      link: 'https://app.powerbi.com/view?r=eyJrIjoiNTJmMzc0MmMtMDQzZS00MWUxLWI3ZjItYzYwYTZkZGVhODVhIiwidCI6IjJlNTdhM2ZlLTkzZjQtNDhiNC04Yzg2LTM0ZmVlYzliNTI1NyJ9',
    },
    // {
    //   titulo: '',
    //   link: '',
    // },
  ])

</script>