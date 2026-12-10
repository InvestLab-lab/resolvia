/* ===== CONFIGURACIÓN =====
   Por defecto el chat llama a /api/chat (api/chat.js), donde vive tu clave de Groq como variable de entorno.
   Modo directo (solo para pruebas): GROQ_API_KEY:"gsk_...", ENDPOINT:"/api/chat" */
const CONFIG={GROQ_API_KEY:"",ENDPOINT:"/api/chat",MODEL:"llama-3.3-70b-versatile",EMAIL:"hola@resolvia.com"};
/* Logo e iconos: se cargan de tu web de Lovable. Para producción descárgalos y cambia ASSETS por tu carpeta. */
const ASSETS="https://resolvia-demo.lovable.app/__l5e/assets-v1/";
