import { createRouter, createWebHistory } from 'vue-router'
import {
  HomePage,
  QuienesSomosPage,
  MisionVisionPage,
  DirectorioConsejoPage,
  ReunionesConsejoPage
} from '@/features/home'

import {
  SistemaRegionalPage,
  ComisionAltoNivelPage,
  InstanciaConcertacionPage
} from '@/features/sistema'


import {
  MarcoConceptualPage, 
} from '@/features/marco'

import {
  ObservatorioInformaPage, 
} from '@/features/observatorio'

import {
  DatosEvidenciasPage, 
} from '@/features/datos'

import {
  RedServiciosPage, 
} from '@/features/servicios'

import {
  NormatividadPage, 
} from '@/features/normatividad'

import {
  RepositorioPage, 
} from '@/features/repositorio'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      // Modulo Home(Inicio)
      {
        path: '',
        name: 'Home',
        component: HomePage
      },
      {
        path: 'quienes-somos',
        name: 'QuienesSomos',
        component: QuienesSomosPage
      },
      {
        path: 'mision-vision',
        name: 'MisionVision',
        component: MisionVisionPage
      },
      {
        path: 'directorio-consejo',
        name: 'DirectorioConsejo',
        component: DirectorioConsejoPage
      },
      {
        path: 'reuniones-consejo',
        name: 'ReunionesConsejo',
        component: ReunionesConsejoPage
      },
      // Modulo Sistema Regional
      {
        path: 'sistema-regional',
        name: 'SistemaRegional',
        component: SistemaRegionalPage
      },
      {
        path: 'comision-alto-nivel',
        name: 'ComisionAltoNivel',
        component: ComisionAltoNivelPage
      },
      {
        path: 'instancia-concertacion',
        name: 'InstanciaConcertacion',
        component: InstanciaConcertacionPage
      },
      // Modulo Marco Conceptual
      {
        path: 'marco-conceptual',
        name: 'MarcoConceptual',
        component: MarcoConceptualPage
      },
      // Modulo Observatorio Informa
      {
        path: 'observatorio-informa',
        name: 'ObservatorioInforma',
        component: ObservatorioInformaPage
      },
      // Modulo Datos y Evidencias
      {
        path: 'datos-evidencias',
        name: 'DatosEvidencias',
        component: DatosEvidenciasPage
      },
      // Modulo Red de servicios
      {
        path: 'red-servicios',
        name: 'RedServicios',
        component: RedServiciosPage
      },
      // Modulo Normatividad
      {
        path: 'normatividad',
        name: 'Normatividad',
        component: NormatividadPage
      },
      // Modulo Repositorio
      {
        path: 'repositorio',
        name: 'repositorio',
        component: RepositorioPage
      },
      // {
      //   path: 'estadisticas-2022',
      //   name: 'Estadisticas2022',
      //   component: RepositorioPage
      // },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
