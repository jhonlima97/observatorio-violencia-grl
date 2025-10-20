<template>
  <div class="bg-white dark:bg-dark text-dark dark:text-white overflow-hidden">
    <section class="container mx-auto px-6">
        <h2 class="text-3xl font-bold mb-10 text-purple-600">A. Notas Informativas - Mayo y Junio</h2>
        <div class="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 gap-5 justify-items-center">
            <div v-for="img in notas" :key="img.imagen">
                <div class="md:col-span-2 flex flex-col items-center">
                  <a :href="img.link" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 z-10 overflow-hidden">
                    <img :src="img.imagen"
                    alt="nota"
                    class="w-full md:w-[400px] lg:w-[600px] xl:w-[1000px] h-auto object-contain border rounded-md shadow-lg"
                    />
                  </a>
                </div>
            </div>
        </div>
    </section>

    <!-- <section class="container mx-auto py-16 px-6">
        <h2 class="text-3xl font-bold mb-10 text-purple-600">B. Articulo</h2>
        <div class="grid md:grid-cols-2 gap-8">
            <div class="md:col-span-2 flex justify-center"> 
                <img
                :src="'/img/no-image.png'"
                alt="Imagen de artículo"
                title="Imagen Ley N° 30364"
                class="w-64 h-64 object-contain border rounded shadow-lg" /> 
            </div>
            <div class="md:col-span-2 flex justify-center"> 
                <img
                :src="'/img/no-image.png'"
                alt="Imagen de artículo"
                title="Imagen Reporte Viloencia de Género"
                class="w-64 h-64 object-contain border rounded shadow-lg" /> 
            </div>
        </div>
    </section> -->

    <!-- <section class="container mx-auto py-16 px-6">
        <h2 class="text-3xl font-bold mb-10 text-purple-600">C. Violencia en los medios</h2>
        <div class="grid md:grid-cols-2 gap-8">
            <div
                v-for="medio in v_medios"
                :key="medio.titulo"
                class="bg-white dark:bg-dark-2 rounded-lg p-6 shadow-md hover:shadow-lg border hover:border-primary transition-all"
                >
                <img
                    :src="medio.img ? medio.img : '/img/no-image.png'"
                    :alt="medio.titulo"
                    class="w-full h-48 object-contain mb-4 rounded border"
                />
                <h4 class="text-xl font-bold text-primary mb-2">{{ medio.titulo }}</h4>
                <p class="text-sm text-gray-700 dark:text-gray-300 text-justify">
                    {{ medio.descripcion }}
                </p>
            </div>
        </div>

    </section> -->

    <section class="container mx-auto py-16 px-6">
      <h2 class="text-3xl font-bold mb-10 text-purple-600">D. Alertas</h2>
      <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 mb-10 mx-10 gap-5">
        <div v-for="doc in alertas"
          :key="doc.titulo"
          class="flex flex-col sm:flex-col md:flex-col lg:flex-col xl:flex-row 
                bg-white dark:bg-dark-2 rounded-lg p-5 shadow-md hover:shadow-lg border hover:border-primary transition-all
                items-center lg:items-center justify-center xl:justify-center text-center lg:text-left gap-5">

          <!-- Portada del Documento -->
          <div class="relative w-72 h-auto flex-shrink-0 mb-4 lg:mb-0 ml-0 lg:ml-6 order-1 group overflow-hidden">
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
          <div class="flex flex-col justify-center flex-grow sm:w-full md:w-auto mb-4 lg:mb-0 order-2">
            <h3 class="text-xl font-semibold text-dark">{{ doc.titulo }}</h3>
          </div>

          <!-- Botón de descarga -->
          <div class="flex items-center justify-center mr-0 lg:mr-4 order-3">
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

    <section class="container mx-auto px-6">
        <h2 class="text-3xl font-bold text-purple-600">E. Sección FAQ</h2>
            <div>
                <!-- Llamamos al componente FAQ-->
                <FAQ />
            </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import FAQ from '@/components/FAQ.vue'

import { ref, onMounted } from 'vue'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
GlobalWorkerOptions.workerSrc = '/js/pdf.worker.min.js'

// Gerneración de link por C/img.
const links = [
  'https://www.facebook.com/share/p/1HoXj5s6PR/',
  'https://www.facebook.com/share/p/14EeofSte74/',
  'https://www.facebook.com/share/p/16psZvVMmZ/',  
  'https://www.facebook.com/share/p/1EV3JwEZQQ/',
  'https://www.facebook.com/share/p/1AnVhbPRzF/',  
  'https://www.facebook.com/share/p/1B2LKA4b5T/',
  'https://www.facebook.com/share/p/19YuqN6i7x/',
  'https://www.facebook.com/share/p/19KvCp5XmF/',  
  'https://www.facebook.com/share/p/18AE9yc8Km/',
  'https://www.facebook.com/permalink.php?story_fbid=pfbid0tygnRmr8xuHRAuJX9dgSyGBJPJq1vQVGfWEy5kMGtcaN3ZSd2FDzc4WnuV7DLGDYl&id=100085812337936',
  'https://www.facebook.com/share/p/1AmdUypqi7/',
]
const notas = Array.from({ length: 11 }, (_, i) => {
  const page = String(i + 1).padStart(4, '0');
  return {
    imagen: `/img/obsiminiaturas/page-${page}.jpg`,
    link: links[i]
  };
});

const dialogVisor = ref(false)
  const pdfUrl = ref('')

const abrirVisor = (doc: Alertas) => {
  pdfUrl.value = doc.link
  dialogVisor.value = true
}

interface Alertas {
  link: string
  titulo?: string
  portada?: string
}

const alertas = ref<Alertas[]>([
  {
    titulo: 'ACTIVACIÓN ALERTA DE EMERGENCIA PARA MUJERES DESAPARECIDAS EN SITUACIÓN DE VIOLENCIA',
    portada: '', // EJEMPLO: Agrega la URL de la miniatura
    link: '/archivos/docs_obsinforma/Activacion-de-la-alerta-de-emergencia-para-mujeres-desaparecidas-en-situacion-de-violencia.pdf',
  },
  {
    titulo: 'CHARLAS INFORMATIVAS DE LA RUTA DE LA POLICIA NACIONAL',
    portada: '',
    link: '/archivos/docs_obsinforma/CHARLAS INFORMATIVAS RUTA POLICIA NACIONAL.pdf',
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
    for (const doc of alertas.value) {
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