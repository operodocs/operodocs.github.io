// Todo el texto editable del sitio vive aquí.
export const contacto = {
  correo: "operodocs@gmail.com",
  // Enlace al Perfil de Negocio de Google. Si está vacío, el botón no aparece.
  google: "https://share.google/KNdArV2Pgsc2guOEy",
  // Página de Facebook. Si está vacío, el botón no aparece.
  facebook: "https://www.facebook.com/OperoDocs",
  // Perfil de Instagram. Si está vacío, el botón no aparece.
  instagram: "https://www.instagram.com/operodocs/",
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
export const portafolioUrl = "/ejemplos/";

// Tabla comparativa de paquetes web (columnas: Básico, Negocio, Completo).
export const comparativa = [
  ["Secciones", "1 página", "3 a 5", "5 o más"],
  ["Diseño a tu medida y adaptado a celular", true, true, true],
  ["Dominio .com o .mx el primer año", true, true, true],
  ["Candado de seguridad (SSL)", true, true, true],
  ["Alta en Google Maps", true, true, true],
  ["Botón de WhatsApp o correo", true, true, true],
  ["Menú, servicios o galería", false, true, true],
  ["Reservas, citas o catálogo en línea", false, false, true],
  ["Entrega", "7 días hábiles", "10 días hábiles", "15 días hábiles"],
];

export const preguntasGenerales = [
  ["¿Cuánto cuesta una página web con ustedes?", "Desde $2,590 MXN el paquete Básico, $4,590 el Negocio y $8,190 el Completo. Los precios están publicados y aplican con un plan mensual de al menos 6 meses."],
  ["¿Cuánto tardan?", "El Básico queda en 7 días hábiles, el Negocio en 10 y el Completo en 15, desde que nos mandas tus fotos y textos."],
  ["¿Cómo pago?", "50% al empezar y 50% al entregar. Si necesitas factura, se agrega el IVA."],
  ["¿El dominio y el sitio son míos?", "Sí. El dominio se registra a tu nombre y, si decides irte, te entregamos tus archivos."],
  ["¿Qué incluye el plan mensual?", "Mantener tu sitio en línea, seguro y respaldado. Según el plan, también cambios de precios, fotos o promociones y un reporte de visitas."],
  ["¿Solo hacen páginas web?", "No. También ordenamos procedimientos y documentos, digitalizamos procesos y te acompañamos a migrar desde CONTPAQi."],
  ["¿Atienden fuera de Guadalajara?", "Sí. Atendemos en persona en Guadalajara, Zapopan, Tlaquepaque, Tonalá y Mazatlán, y a distancia en todo México."],
  ["¿Cómo empezamos?", "Escríbenos con el formulario de abajo o a operodocs@gmail.com. Agendamos 20 minutos para conocer tu negocio, sin costo."],
];

export const pasos = [
  { titulo: "Platicamos", texto: "20 minutos, en persona o por videollamada. Nos cuentas qué te quita tiempo." },
  { titulo: "Propuesta clara", texto: "Precio cerrado y tiempos por escrito. Sin letras chiquitas." },
  { titulo: "Construimos", texto: "Te mostramos avances y ajustamos contigo. Tu sitio básico, en 7 días hábiles." },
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
