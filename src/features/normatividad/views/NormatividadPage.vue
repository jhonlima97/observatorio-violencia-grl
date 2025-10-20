<template>
  <div class="bg-white dark:bg-dark text-dark dark:text-white overflow-hidden">
    <div class="bg-purple-700 w-full py-10 text-center">
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white"> Ordenanzas Distritales y Provinciales</h1>
    </div>

    <section class="container py-10">
      <div class="grid sm:grid-cols-1 md:grid-cols-2 md:mx-5 lg:grid-cols-2 xl:grid-cols-2 mb-10 mx-10 gap-5">
        <div v-for="doc in ordenanzas"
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
          <!-- Icono visor para abir el dialog -->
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
      <!-- Icono para descargar documento -->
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
  </div>

</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.js'

const dialogVisor = ref(false)
const pdfUrl = ref('')

const abrirVisor = (doc: Ordenanzas) => {
  pdfUrl.value = doc.link
  dialogVisor.value = true
}

interface Ordenanzas {
  titulo: string
  portada?: string
  link: string
}

const ordenanzas = ref<Ordenanzas[]>([
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE CAYALTI',
    portada: '', // EJEMPLO: Agrega la URL de la miniatura
    link: '/archivos/docs_normatividad/DISTRITO CAYALTI.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE JAYANCA',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO JAYANCA.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE JOSE LEONARDO ORTIZ',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO JLO.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE LA VICTORIA',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO LA VICTORIA.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE LAGUNAS',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO LAGUNAS.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE MOTUPE',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO MOTUPE.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE OLMOS',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO OLMOS.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE POMALCA',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO POMALCA.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE PUEBLO NUEVO',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO PUEBLO NUEVO.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD DISTRITAL DE REQUE',
    portada: '',
    link: '/archivos/docs_normatividad/DISTRITO REQUE.pdf',
  },
  ////////////////////////////////////////ORDENANZAS PROVINCIALES//////////////////
  {
    titulo: 'MUNICIPALIDAD PROVINCIAL DE FERREÑAFE',
    portada: '',
    link: '/archivos/docs_normatividad/PROVINCIA FERREÑAFE.pdf',
  },
  {
    titulo: 'MUNICIPALIDAD PROVINCIAL DE LAMBAYEQUE',
    portada: '',
    link: '/archivos/docs_normatividad/PROVINCIA LAMBAYEQUE.pdf',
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
  for (const doc of ordenanzas.value) {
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