// Todo el texto editable del sitio vive aquí.
export const contacto = {
  correo: "operodocs@gmail.com",
  // Enlace al Perfil de Negocio de Google. Si está vacío, el botón no aparece.
  google: "https://share.google/KNdArV2Pgsc2guOEy",
  zonas: ["Guadalajara", "Zapopan", "Tlaquepaque", "Tonalá", "Mazatlán"],
};

export const servicios = [
  { num: "01", titulo: "Sitios web", img: "/img/portafolio/mariscos-premium-desk.jpg",
    texto: "Una página que presenta tu negocio, se ve impecable en celular y hace que los clientes te contacten fácil.",
    puntos: ["Diseño a tu medida", "Google Maps y WhatsApp", "Rápida y segura"] },
  { num: "02", titulo: "Procedimientos y documentos", img: "/img/papeles.jpg",
    texto: "Instructivos, procedimientos y checklists claros, actualizados y listos para auditorías de clientes o ISO.",
    puntos: ["Formatos ordenados", "Versiones al día", "Listos para auditoría"] },
  { num: "03", titulo: "Digitalización de procesos", img: "/img/graficas.jpg",
    texto: "Pasamos del papel y el Excel suelto a información organizada, fácil de encontrar y de compartir con tu equipo.",
    puntos: ["Menos papel", "Todo en un lugar", "Acceso desde el celular"] },
  { num: "04", titulo: "Migración desde CONTPAQi", img: "/img/notas.jpg",
    texto: "Te acompañamos a mover y ordenar tu información hacia una arquitectura digital más moderna, sin perder nada.",
    puntos: ["Plan paso a paso", "Información respaldada", "Acompañamiento cercano"] },
];

export const trabajos = [
  { slug: "mariscos-premium", nombre: "Mariscos", lugar: "Mazatlán" },
  { slug: "barberia", nombre: "Barbería", lugar: "Mazatlán" },
  { slug: "consultorio-dental", nombre: "Consultorio dental", lugar: "Guadalajara" },
  { slug: "despacho-contable", nombre: "Despacho contable", lugar: "Zapopan" },
  { slug: "ferreteria-zapopan", nombre: "Ferretería", lugar: "Zapopan" },
  { slug: "taller-mecanico", nombre: "Taller mecánico", lugar: "Tlaquepaque" },
];
export const portafolioUrl = "https://isaaclego257-sys.github.io/sitios-web-ejemplo/";

export const pasos = [
  { titulo: "Platicamos", texto: "20 minutos, en persona o por videollamada. Nos cuentas qué te quita tiempo." },
  { titulo: "Propuesta clara", texto: "Precio cerrado y tiempos por escrito. Sin letras chiquitas." },
  { titulo: "Construimos", texto: "Te mostramos avances y ajustamos contigo. Tu sitio básico, listo en una semana." },
  { titulo: "Te acompañamos", texto: "Publicamos, cuidamos la seguridad y hacemos cambios cuando los necesites." },
];

export const paquetes = [
  { nombre: "Básico", precio: "$2,590", puntos: ["Una sola página", "Fotos, horario y mapa", "Botón de WhatsApp", "Alta en Google Maps"] },
  { nombre: "Negocio", precio: "$4,590", destacado: true, puntos: ["De 3 a 5 secciones", "Menú o servicios y galería", "Ubicación y contacto", "Google Maps y WhatsApp"] },
  { nombre: "Completo", precio: "$8,190", puntos: ["Todo lo de Negocio", "Reservas o citas en línea", "o catálogo de productos", "Google Maps y WhatsApp"] },
];
export const planes = [
  { nombre: "Esencial", precio: "$349", puntos: ["Sitio siempre en línea", "Candado de seguridad (SSL)", "Respaldos y actualizaciones"] },
  { nombre: "Crece", precio: "$649", puntos: ["Todo lo de Esencial", "2 cambios al mes", "Reporte mensual de visitas"] },
  { nombre: "Pro", precio: "$1,090", puntos: ["Todo lo de Crece", "Cambios pequeños sin límite", "Revisión mensual de seguridad"] },
];
