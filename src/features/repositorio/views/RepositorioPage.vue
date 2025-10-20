<template>
  <section class="container mx-auto py-5 px-4">
    <div class="text-center mb-5">
      <h1 class="text-4xl font-bold text-purple-600 mb-4">Portal de datos - Gobierno Regional de Lambayeque</h1>
    </div>
 
    <div class="max-w-4xl mx-auto text-center">
        <p class="text-gray-700 dark:text-gray-300 text-justify mb-6">
          Datos estadísticos | Casos de Violencia contra la Mujer y los Integrantes del Grupo Familiar de la Región Lambayeque<br><br>
          Información estadística clasificada por años (2022 - 2025) sobre casos de Violencia de Género, de la Mujer, del Niño, etc.<br><br>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat adipisci provident autem eveniet necessitatibus eligendi fugiat sint et laboriosam laborum esse totam, eos labore vero reiciendis illo architecto ut quisquam!<br><br>
        </p>
    </div>
    <br>
    <!-- DOCUMENTOS -->
    <h3 class="text-3xl font-bold text-center text-purple-600 dark:text-white mb-6"> Documentos del Repositorio </h3>
    <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 mb-10 mx-10 gap-5">
      <div v-for="doc in documentos"
        :key="doc.titulo"
        class="flex flex-col sm:flex-col md:flex-col lg:flex-col xl:flex-row 
              bg-white dark:bg-dark-2 rounded-lg p-5 shadow-md hover:shadow-lg border hover:border-primary transition-all
              items-center lg:items-center justify-center xl:justify-center text-center lg:text-left gap-5">

        <!-- Portada del Documento -->
        <div class="relative w-72 h-auto flex-shrink-0 mb-4 lg:mb-4 order-1 group overflow-hidden">
          <img
            :src="doc.portada ? doc.portada : '/img/no-image.png'"
            :alt="doc.titulo"
            class="w-full h-full object-contain border rounded"
          />
          <!-- Icono visor para abrir el dialog -->
          <div class="absolute inset-0 items-center justify-center z-10 hidden group-hover:flex">
            <v-btn
              color="purple" @click="abrirVisor(doc)"
              class="group-hover:scale-105 transition-transform"
              title="Ver documento"
              variant="flat"
            >
              <v-icon color="white" class="text-2xl">mdi-eye</v-icon>
            </v-btn>
          </div>
        </div>

        <!-- Título -->
        <div class="flex flex-col justify-center flex-grow sm:w-full md:w-auto mb-4 lg:mb-4 order-2">
          <h3 class="text-xl font-semibold text-dark">{{ doc.titulo }}</h3>
        </div>

        <!-- Botón de descarga -->
        <div class="flex items-center justify-center lg:justify-start order-3">
          <a :href="doc.link" download
            class="inline-flex items-center px-4 py-2 text-sm font-semibold bg-purple-600 text-white rounded hover:bg-purple-700 transition"
            title="Descargar Documento PDF">
            <v-icon>mdi-download</v-icon>
          </a>
        </div>

      </div>
    </div>
    <!-- Dialog para vizualizar el documento -->
    <v-dialog v-model="dialogVisor" max-width="90vw" persistent scrollable>
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <v-icon>mdi-book-open-variant</v-icon>
          <span>VISOR DE DOCUMENTOS</span>
          <v-btn icon @click="dialogVisor = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text style="height: 80vh;">
          <iframe
            v-if="pdfUrl"
            :src="pdfUrl"
            width="100%"
            height="100%"
            style="border: none;"
          ></iframe>
        </v-card-text>
      </v-card>
    </v-dialog>
  </section>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
  GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.js'

  const dialogVisor = ref(false)
  const pdfUrl = ref('')

  const abrirVisor = (doc: Documentos) => {
    pdfUrl.value = doc.link
    dialogVisor.value = true
  }

  interface Documentos {
    link: string
    titulo?: string
    portada?: string
  }

  const documentos = ref<Documentos[]>([
    {
      titulo: 'Afrodescendientes en América Latina y el Caribe',
      link: '/archivos/docs_repositorio/AFRODECENDIENTES.pdf',
      portada: '' // EJEMPLO: Agrega la URL de la miniatura
    },
    {
      titulo: 'Violación Sexual de Menores de Edad',
      link: '/archivos/docs_repositorio/Boletin Violacion sexual menor de edad.pdf',
      portada: ''
    },
    {
      titulo: 'Diagnostico Sobre el fenómeno de la Desaparición de Personas en el Perú',
      link: '/archivos/docs_repositorio/Diagnostico Desaparición Peru.pdf',
      portada: ''
    },
    {
      titulo: 'Genero, violencias y castigos en el Sur Global',
      link: '/archivos/docs_repositorio/Genero-violencias-y-castigos.pdf',
      portada: ''
    },
    {
      titulo: 'Panorama legal para la eliminación de la violencia contra las Mujeres',
      link: '/archivos/docs_repositorio/PANANORAMA-LEGAL-DE-LA-VIOLENCIA.pdf',
      portada: ''
    },
    {
      titulo: 'Patrones de violencia contra las Mujeres en America Latina y el Caribe',
      link: '/archivos/docs_repositorio/PATRONES DE VIOLENCIA.pdf',
      portada: ''
    },
    {
      titulo: 'Boletín Igualdad de Género N° 4',
      link: '/archivos/docs_repositorio/BOLETIN-IGUALDAD-DE-GENERO.pdf',
      portada: ''
    },
    {
      titulo: 'Boletín Igualdad de Género N° 5',
      link: '/archivos/docs_repositorio/Puentes-para-la-Igualdad-de-Genero.pdf',
      portada: ''
    },
    {
      titulo: 'Cartilla Gráfica - Política Nacional de Igualdad de Género',
      link: '/archivos/docs_repositorio/Cartilla-grafica-PNIG-2022.pdf',
      portada: ''
    },
    {
      titulo: 'Consideraciones para la identificación y el abordaje',
      link: '/archivos/docs_repositorio/Consideraciones-para-la-identificacion-y-el-abordaje.pdf',
      portada: ''
    },
    {
      titulo: 'Diptico Campaña Corazón Azul Perú',
      link: '/archivos/docs_repositorio/Diptico_Campaña-Corazon-Azul-Peru.pdf',
      portada: ''
    },
    {
      titulo: 'Guía informativa para funcionarias y funcionarios públicos',
      link: '/archivos/docs_repositorio/Guia-informativa-para-funcionarias-y-funcionarios-publicos-PNIG.pdf',
      portada: ''
    },
    {
      titulo: 'Violencia de género contra las niñas y mujeres con discapacidad',
      link: '/archivos/docs_repositorio/Informe-Violencia-Discapacidad.pdf',
      portada: ''
    },
    {
      titulo: 'Adecuado procesamieno de casos de violencia de género en población con discapacidad',
      link: '/archivos/docs_repositorio/MANUAL-DISCAPACIDAD-CON-DEPOSITO-LEGAL.pdf',
      portada: ''
    },
    {
      titulo: 'Características criminológicas de las muertes dolosas de personas LGTB en Peru 2012 - 2021',
      link: '/archivos/docs_repositorio/Muertes-dolosas-de-personas-LGTB-Ministerio-Publico.pdf',
      portada: ''
    },
    {
      titulo: 'Pautas igualitarias para promover los derechos de las personas LGBTI',
      link: '/archivos/docs_repositorio/Pautas-igualitarias-para-promover-los-derechos-de-las-personas-LGBTI.pdf',
      portada: ''
    },
    {
      titulo: 'Protocolo Base de Actuación Conjunta PBAC',
      link: '/archivos/docs_repositorio/PBAC_amigable.pdf',
      portada: ''
    },
    {
      titulo: 'Protocolo Base de Actuación Conjunta Completo',
      link: '/archivos/docs_repositorio/PBAC_completo.pdf',
      portada: ''
    },
    {
      titulo: 'PBAC - CENTROS EMERGENCIA MUJER Y  ESTABLECIMIENTOS DE SALUD',
      link: '/archivos/docs_repositorio/Protocolo_CEM-EESS.pdf',
      portada: ''
    },
    {
      titulo: 'Protocolo Interinstitucional de acción frente al feminicidio',
      link: '/archivos/docs_repositorio/Protocolo_Feminicidio_compressed.pdf',
      portada: ''
    },
    {
      titulo: 'Rol de los Gobiernos Subnacionales frente a la lucha contra la trata de personas',
      link: '/archivos/docs_repositorio/rol-de-los-gobiernos-subnacionales.pdf',
      portada: ''
    },
    {
      titulo: 'Promoviendo el uso del lenguaje inclusivo en las entidades públicas',
      link: '/archivos/docs_repositorio/Si-no-me-nombras-no-existo.pdf',
      portada: ''
    },
    {
      titulo: 'Tratamiento informativo de los casos de feminicidio en la prensa y TV',
      link: '/archivos/docs_repositorio/Tratamiento-informativo-de-los-casos-de-feminicidio-en-la-prensa-y-TV.pdf',
      portada: ''
    },
    {
      titulo: 'Triptico Atencion integral del embarazo de niñas y adolescentes producto de violacion sexual',
      link: '/archivos/docs_repositorio/triptico-Atencion-integral-del-embarazo-de-ninas-y-adolescentes-producto-de-violacion-sexual.pdf',
      portada: ''
    },
    {
      titulo: 'TRIPTICO TRATA DE PERSONAS - AYMARA',
      link: '/archivos/docs_repositorio/Triptico-Trata-de-personas-Aymara.pdf',
      portada: ''
    },
    {
      titulo: 'Triptico Denuncia la Trata de Personas',
      link: '/archivos/docs_repositorio/Triptico-Trata-de-personas-español.pdf',
      portada: ''
    },

  ])

    const getPreviewImage = async (url: string): Promise<string> => {
    const loadingTask = getDocument(url)
    const pdf = await loadingTask.promise
    const page = await pdf.getPage(1)
    const viewport = page.getViewport({ scale: 1 })

    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context) throw new Error('No se pudo obtener el contexto 2D del canvas')
    canvas.height = viewport.height
    canvas.width = viewport.width

    await page.render({ canvasContext: context, viewport }).promise

    return canvas.toDataURL()
  }

  onMounted(async () => {
    for (const doc of documentos.value) {
      try {
        const preview = await getPreviewImage(doc.link)
        //console.log('Portada generada')
        doc.portada = preview
        //ordistritales.value = [...ordistritales.value] // fuerza reactividad
      } catch (error) {
        console.error(`Error al cargar portada para ${doc.titulo}`, error)
      }
    }
  })
</script>