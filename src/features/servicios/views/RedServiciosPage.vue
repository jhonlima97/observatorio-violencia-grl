<template>
    <div class="bg-white dark:bg-dark text-dark dark:text-white overflow-hidden">
        <div class="bg-purple-700 w-full py-10 text-center">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">Redes de servicios</h1>
        </div>

        <section class="container py-10">
            <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:mx-10 gap-5">
                <div
                    v-for="entidad in entidades"
                    :key="entidad.titulo"
                    class="group relative overflow-hidden flex flex-col bg-white dark:bg-dark-2 rounded-lg p-5 shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700
                           transition-all duration-300 h-full cursor-pointer card-hover-effect">
                    <a :href="entidad.link" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 z-10 overflow-hidden">
                        <img
                            :src="entidad.img ? entidad.img : '/img/no-image.png'"
                            :alt="entidad.titulo"
                            class="w-full h-36 object-contain mb-4 border rounded p-2 bg-white dark:bg-dark-2 image-zoom"
                        />
                    </a>
                    <h3 class="text-xl font-semibold mb-2 text-center group-hover:text-white transition-colors duration-300 z-10">
                        <a :href="entidad.link" target="_blank" rel="noopener noreferrer">{{ entidad.titulo }}</a>
                    </h3>
                    <p class="text-sm text-gray-700 dark:text-gray-300 text-justify flex-grow group-hover:text-white transition-colors duration-300 z-10">
                        {{ entidad.descripcion }}
                    </p>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Entidades {
    titulo: string;
    descripcion: string;
    img: string;
    link: string;
}
const entidades  = ref<Entidades[]>([
    {
        titulo: 'Línea 113 - Salud Mental',
        descripcion: `La Línea 113 del Ministerio de Salud (MINSA) es un servicio telefónico gratuito que brinda información, orientación y 
        apoyo en diversos temas de salud a la población. Funciona las 24 horas del día y cuenta con profesionales de la salud 
        capacitados para atender consultas en áreas como psicología, medicina, obstetricia, y nutrición, etc.`,
        img: '/img/logosentidades/TELESALUD MINSA PERU.png',    // Reemplaza con la URL real de la imagen
        link: 'https://youtu.be/TIgKu-yoJGs/'                   // Agrega el link correspondiente si lo tienes
    },
    {
        titulo: 'Línea 105 - POLICIA NACIONAL DEL PERÚ',
        descripcion: `La Policía Nacional es un organismo estatal, una institución del Poder Ejecutivo, adscrita al Ministerio del Interior, 
        encargada de garantizar, mantener y restablecer el orden interno, así como de proteger y brindar ayuda a las personas y a la comunidad.`,
        img: '/img/logosentidades/105-PNP.png',
        link: 'https://www.facebook.com/share/v/19RT1Jjcks/'
    },
    {
        titulo: 'Fono Alegra 1884 - Orientación Legal Gratuita',
        descripcion: `Línea telefónica del Ministerio de Justicia y Derechos Humanos del Perú, que brinda orientación 
                legal a personas de escasos recursos y en situación de vulnerabilidad. Funciona como una herramienta para acceder a 
                servicios de asistencia legal gratuita, especialmente para aquellos que no pueden costear un abogado.`,
        img: '/img/logosentidades/linea-1884.png',
        link: 'https://youtu.be/8VbViWZpbNI?si=lW4Yr2T09C7ygcWz/'
    },
    //////////////////////////////////
    {
        titulo: 'CSJLA - Yaykuna Perú',
        descripcion: `La plataforma Yaykuna, es una herramienta desarrollada por la Corte Superior de Justicia de Lambayeque para visibilizar estadísticas sobre violencia familiar y de género en la región. Su nombre, proviene del quechua y significa "acceso", lo que refleja su objetivo de facilitar información relevante sobre este problema.`,
        img: '/img/logosentidades/yaikuna_01.svg',
        link: 'https://yaikuna.csjla.pe/reportes'
    },
    {
        titulo: 'PODER JUDICIAL',
        descripcion: `La Gerencia General, es el órgano ejecutivo, técnico y administrativo del Poder Judicial que tiene a su cargo las funciones de ejecución, coordinación y supervisión de las actividades administrativas no Jurisdiccionales del Poder Judicial. La Gerencia General depende del Consejo Ejecutivo...`,
        img: '/img/logosentidades/poderjudicial.png', // Reemplaza con la URL real de la imagen
        link: 'https://www.pj.gob.pe/wps/wcm/connect/CorteSuprema/s_cortes_suprema_home/as_Inicio/' // Agrega el link correspondiente si lo tienes
    },
    {
        titulo: 'MINISTERIO PÚBLICO Instituto de Medicina Legal y Ciencias Forenses',
        descripcion: `Realiza peritajes, investigación forense y emite dictámenes técnico-científicos, así como brindar asesoramiento en la especialidad a la función fiscal, judicial y otros que colaboren con la administración de justicia.`,
        img: '/img/logosentidades/mp-iml.png',
        link: 'https://www.mpfn.gob.pe/iml/'
    },
    {
        titulo: 'MINISTERIO PÚBLICO Fiscalía de Turno',
        descripcion: `Muestra la lista de turno de la fiscalía de Lima y provincia.`,
        img: '/img/logosentidades/mp-fn.png',
        link: 'https://www.gob.pe/institucion/mpfn/colecciones/10740-fiscalias-de-turno'
    },
    {
        titulo: 'MINISTERIO PÚBLICO Unidades Distritales de Asistencia de Victimas y Testigos',
        descripcion: `Permite conocer la dirección de la unidad, al seleccionar el distrito fiscal, haciendo un click para ver su contenido.`,
        img: '/img/logosentidades/mp-fn.png',
        link: 'https://www.gob.pe/35503-ministerio-publico-fiscalia-de-la-nacion-distrito-fiscal-de-lambayeque'
    },
    {
        titulo: 'FISCALÍAS Denuncia Web',
        descripcion: `El Ministerio Público es un organismo autónomo del Estado y tiene como funciones principales la defensa de la legalidad, de los derechos ciudadanos y de los intereses públicos.`,
        img: '/img/logosentidades/mp-fn.png',
        link: 'https://portal.mpfn.gob.pe/denuncias-en-linea'
    },
    {
        titulo: 'CHAT 100 Estamos para ayudarte',
        descripcion: `Servicio personalizado a través de Internet y en tiempo real, a cargo de profesionales del MIMP que te brindan información y orientación psicológica a fin de identificar situaciones de riesgo.`,
        img: '/img/logosentidades/chat100.png',
        link: 'https://chat100.aurora.gob.pe/'
    },
    {
        titulo: 'CAI - Centro de Atención Institucional',
        descripcion: `El CAI es un servicio de intervención con varones adultos, que han sido sentenciados por actos de violencia familiar y que son remitidos por el juez de paz y/o juzgado de familia para su recuperación.`,
        img: '/img/logosentidades/CAI.png',
        link: 'https://www.gob.pe/12457-centros-de-atencion-institucional-para-sancionados-por-violencia-contra-la-pareja'
    },
    {
        titulo: 'SAU (MIMP)',
        descripcion: `Es un servicio gratuito y especializado cuya finalidad es brindar en forma inmediata, eficaz y oportuna, atención a las víctimas de los casos de violencia familiar y sexual que llaman a la Línea 100.`,
        img: '/img/logosentidades/SAU.png',
        link: 'https://www.gob.pe/institucion/mimp/noticias/314897-mimp-servicio-de-atencion-urgente-atendio-mas-de-5-mil-casos-de-alto-riesgo-en-violencia-contras-las-mujeres-en-lo-que-va-del-ano'
    },
    {
        titulo: 'CEM - Centro Emergencia Mujer',
        descripcion: `Los CEM son servicios públicos especializados y gratuitos de atención integral y multidisciplinaria para víctimas de violencia familiar y sexual, en los cuales se brinda orientación legal y psicológica.`,
        img: '/img/logosentidades/CEM.png',
        link: 'https://www.gob.pe/479-reportar-casos-de-violencia-contra-las-mujeres-e-integrantes-del-grupo-familiar'
    },
    
])

</script>

<style scoped>
    .card-hover-effect {
        position: relative;
        z-index: 0; 
    }

    .card-hover-effect::before {
        content: '';
        position: absolute;
        top: 0;
        right: 0; /* Empieza desde la derecha */
        width: 0; /* Inicialmente no tiene ancho */
        height: 100%;
        background-color: var(--color-primary, #6b21a8); /* bg-purple-700 = #6b21a8 */
        transition: width 0.5s ease-out; /* Transición para el ancho */
        z-index: -1;
    }

    .card-hover-effect:hover::before {
        width: 100%;
        left: 0;
        right: auto;
    }

    /* Nuevas reglas para el efecto de zoom en la imagen */
    .image-zoom {
        transition: transform 0.5s ease-in-out; /* Transición suave para el zoom */
    }

    .group:hover .image-zoom {
        transform: scale(1.1); /* Hace la imagen un 10% más grande al hacer hover en el card */
    }
</style>