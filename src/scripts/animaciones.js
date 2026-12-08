// Animaciones de scroll: Motion (MIT) + Lenis (MIT).
// Si el usuario pidió "reducir movimiento", no se anima nada y todo se ve completo.
import { animate, scroll, inView, stagger } from "motion";
import Lenis from "lenis";

const raiz = document.documentElement;
const conMovimiento = raiz.classList.contains("js-anim");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const escritorio = () => matchMedia("(min-width: 1024px)").matches;
const suave = [0.22, 1, 0.36, 1];

if (conMovimiento) {
  // Scroll suave con Lenis (en celular Lenis deja el scroll táctil nativo).
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const tick = (t) => { lenis.raf(t); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  $$('a[href^="#"], a[href^="/#"]').forEach((a) => a.addEventListener("click", (e) => {
    const destino = a.getAttribute("href").replace(/^\//, "");
    if (destino.length < 2 || !document.querySelector(destino)) return;
    e.preventDefault();
    lenis.scrollTo(destino, { offset: -56 });
  }));

  // Portada: el monograma se dibuja y el titular sube línea por línea.
  animate("[data-trazo]", { strokeDasharray: ["0 1", "1 1"] }, { duration: 1.4, delay: stagger(0.25), ease: suave });
  animate(".linea-titular > span", { y: ["110%", "0%"] }, { duration: 1, delay: stagger(0.12, { startDelay: 0.35 }), ease: suave });
  const logo = $("[data-portada-logo]");
  if (logo) {
    scroll((p) => {
      logo.style.transform = `scale(${1 - p * 0.35}) translateY(${p * 80}px)`;
      logo.style.opacity = String(Math.max(0, 1 - p * 1.2));
    }, { target: $("#portada"), offset: ["start start", "end start"] });
  }

  // Aparición suave de bloques al entrar en pantalla.
  inView("[data-revelar]", (el) => {
    animate(el, { opacity: [0, 1], y: [32, 0] }, { duration: 0.9, ease: suave });
  }, { amount: 0.25 });

  // Parallax de fotos.
  $$("[data-parallax]").forEach((img) => scroll((p) => {
    img.style.transform = `translateY(${(p - 0.5) * 24}%)`;
  }, { target: img.parentElement, offset: ["start end", "end start"] }));

  // Manifiesto: las palabras se iluminan conforme bajas.
  const man = $("[data-manifiesto]");
  if (man) {
    const palabras = $$(".palabra", man);
    scroll((p) => {
      const n = Math.round(p * 1.25 * palabras.length);
      palabras.forEach((w, i) => { w.style.opacity = i < n ? "1" : ".18"; });
    }, { target: man, offset: ["start start", "end end"] });
  }

  // Galería horizontal (solo computadora; en celular se desliza con el dedo).
  const gal = $("[data-galeria]");
  const pista = $("[data-galeria-pista]");
  if (gal && pista) {
    scroll((p) => {
      if (!escritorio()) { pista.style.transform = ""; return; }
      const extra = pista.scrollWidth - window.innerWidth;
      pista.style.transform = `translateX(${-Math.max(0, extra) * p}px)`;
    }, { target: gal, offset: ["start start", "end end"] });
  }

  // Línea del proceso que se dibuja.
  const linea = $("[data-proceso-linea]");
  if (linea) {
    scroll((p) => { linea.style.transform = `scaleX(${Math.min(1, p * 1.6)})`; },
      { target: $("[data-proceso]"), offset: ["start 85%", "end 40%"] });
  }
}

// Formulario de contacto: arma un correo listo para enviar (sin servicios de pago).
$$("[data-formulario]").forEach((f) => f.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(f);
  const cuerpo = `Hola, soy ${d.get("nombre")} de ${d.get("negocio")}.\n\nMe interesa: ${d.get("servicio")}.\n\n${d.get("mensaje") || ""}`;
  const asunto = `Contacto desde la web: ${d.get("negocio")}`;
  location.href = `mailto:${f.dataset.formulario}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  f.querySelector("[data-formulario-aviso]").classList.remove("hidden");
}));

// Botón "Copiar correo".
$$("[data-copiar]").forEach((b) => b.addEventListener("click", async () => {
  const original = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = "¡Copiado!"; }
  catch { b.textContent = b.dataset.copiar; }
  setTimeout(() => { b.textContent = original; }, 2000);
}));

// Servicios: cambia la foto fija según la tarjeta activa.
const imgs = $$("[data-servicio-img]");
inView("[data-servicio]", (el) => {
  const i = el.dataset.servicio;
  imgs.forEach((im) => {
    const activa = im.dataset.servicioImg === i;
    im.classList.toggle("opacity-100", activa);
    im.classList.toggle("scale-100", activa);
    im.classList.toggle("opacity-0", !activa);
    im.classList.toggle("scale-105", !activa);
  });
}, { amount: 0.5 });
