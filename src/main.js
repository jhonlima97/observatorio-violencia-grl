import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { createVuetify } from "vuetify";
import "vuetify/styles";                        // Estilos de Vuetify
import "@mdi/font/css/materialdesignicons.css"; // Iconos Material Design
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

//import "./assets/styles.css";
import router from './features/router/index'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: "mdi", // Configura Material Design Icons
  },
  theme: {
    defaultTheme: "customTheme",
    themes: {
      customTheme: {
        dark: false,
        colors: {
          primary: "#7B1F1F", // Rojo osc 
          secondary: "#E69B00", // Naranja
          accent: "#E69B00", // Color de acento para hovers o detalles
          background: "#FFFFFF",
          error: "#FF5252",
          success: "#4CAF50",
        },
      },
    },
  },
  defaults: {
    VApp: {
      style: "font-family: 'Poppins', sans-serif;",
    },
  },
});

const app = createApp(App);
app.use(router); // Registra Vue Router
app.use(vuetify);
app.mount("#app");
