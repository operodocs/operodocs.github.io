/* Amelie Flower's MX · propuesta de diseño hecha por Opero Docs. Sin dependencias, salvo Lenis (MIT) para suavizar el scroll. */
(function () {
  'use strict';
  var d = document, w = window, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var limita = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.documentElement.classList.add('js');
  var lenis = !quieto && w.Lenis ? new w.Lenis({ lerp: 0.12, anchors: true }) : null;
  function irY(y) { if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else w.scrollTo(0, y); }
  /* para la sección de la lili: ir a un punto de la página en tantos segundos */
  w.AF.ir = function (y, s) { if (lenis) lenis.scrollTo(y, { duration: s, easing: function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; } }); else w.scrollTo(0, y); };

  /* ---------- catalogo: en computadora avanza de lado con el scroll; en celular se desliza con el dedo ---------- */
  var catalogo = $('#flores'), fijo = $('#fijo'), tira = $('#tira'), hojas = $$('.hoja', tira), guia = $('#flor-avance'), corre = false, ancho = 0, ini = 0;
  var mecen = $$('.hoja>img', tira).filter(function (i) { return !i.closest('.h-gerberas,.h-rosas'); });
  function medir() {
    corre = !quieto && w.innerWidth >= 900 && matchMedia('(hover: hover) and (pointer: fine)').matches;
    catalogo.classList.toggle('corre', corre);
    if (corre) { fijo.scrollLeft = 0; ancho = tira.scrollWidth - w.innerWidth; catalogo.style.height = ancho + fijo.offsetHeight + 'px'; }
    else { catalogo.style.height = ''; tira.style.transform = ''; mecen.forEach(function (i) { i.style.transform = ''; }); }
    ini = catalogo.getBoundingClientRect().top + w.scrollY; pinta();
  }
  function irHoja(i) {
    var h = hojas[i], x = h.offsetLeft - (w.innerWidth - h.offsetWidth) / 2;
    if (corre) irY(ini + limita(x, 0, ancho)); else fijo.scrollTo({ left: x, behavior: quieto ? 'auto' : 'smooth' });
  }
  $$('[data-ir]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); irHoja(+a.dataset.ir); }); });
  tira.addEventListener('focusin', function (e) {
    if (!corre || !e.target.matches(':focus-visible')) return;
    fijo.scrollLeft = 0; var i = hojas.indexOf(e.target.closest('.hoja')); if (i > -1) irHoja(i);
  });

  /* ---------- frase que se enciende palabra por palabra ---------- */
  var cita = $('#cita'), palabras = [];
  cita.innerHTML = cita.textContent.trim().split(/\s+/).map(function (p) { return '<span class="p">' + p + '</span>'; }).join(' ');
  palabras = $$('.p', cita);

  /* ---------- todo lo que depende del scroll ---------- */
  var barra = $('#barra'), portada = $('.portada'), ramo = $('.ramo'), l1 = $('.l1'), l3 = $('.l3'), tarjeta = $('#tarjeta'), rosas = $('#rosas-cierre'), flotante = $('#flotante'), forma = $('#forma'), historia = $('#historia'), contacto = $('#contacto');
  function pinta() {
    var y = w.scrollY, vh = w.innerHeight, vw = w.innerWidth;
    barra.classList.toggle('firme', y > portada.offsetHeight - 90);
    flotante.classList.toggle('ver', historia.getBoundingClientRect().top < vh * .5 && contacto.getBoundingClientRect().top > vh * .75);
    if (quieto) return;
    if (y < vh * 1.1) {
      var t = y / vh; ramo.style.transform = 'translateY(' + t * 9 + '%) scale(' + (1 + t * .05) + ')';
      l1.style.transform = 'translateX(' + -t * 5 + 'vw)'; l3.style.transform = 'translateX(' + t * 5 + 'vw)';
    }
    if (corre) {
      var p = limita((y - ini) / ancho, 0, 1); tira.style.transform = 'translate3d(' + -p * ancho + 'px,0,0)';
      guia.style.left = p * 100 + '%'; guia.style.transform = 'rotate(' + p * 900 + 'deg)';
      if (y > ini - vh && y < ini + ancho + vh) mecen.forEach(function (i) {
        var h = i.parentNode, o = (h.offsetLeft + h.offsetWidth / 2 - p * ancho - vw / 2) / vw;
        if (Math.abs(o) < .9) i.style.transform = 'rotate(' + (-o * 6) + 'deg)';
      });
    }
    var r = cita.getBoundingClientRect(), a = limita((vh * .84 - r.top) / (r.height + vh * .12), 0, 1), n = Math.round(a * palabras.length);
    palabras.forEach(function (s, i) { s.classList.toggle('si', i < n); });
    r = tarjeta.parentNode.getBoundingClientRect(); a = limita((vh - r.top) / (vh * .8), 0, 1); a = 1 - Math.pow(1 - a, 3);
    tarjeta.style.transform = 'translateY(' + (1 - a) * 90 + 'px) rotate(' + (1 - a) * -13 + 'deg)';
    r = rosas.parentNode.getBoundingClientRect(); var b = vw < 900 ? rosas.offsetTop : 0; a = limita((vh - r.top - b) / (vh * .85), 0, 1); a = 1 - Math.pow(1 - a, 2);
    rosas.style.transform = 'translateY(' + (1 - a) * 34 + '%)';
  }
  var pend = false; function pide() { if (!pend) { pend = true; requestAnimationFrame(function () { pend = false; pinta(); }); } }
  w.addEventListener('scroll', pide, { passive: true });
  w.addEventListener('resize', medir); w.addEventListener('load', medir);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(medir);
  if (lenis) (function cuadro(t) { lenis.raf(t); requestAnimationFrame(cuadro); })(0);

  /* ---------- la carta ---------- */
  var F = w.AF.flores, escena = $('#escena'), foto = $('#escena-ramo'), texto = $('#carta-texto'), firmaV = $('#carta-firma'), papel = $('.papel'), msj = $('#mensaje'), firma = $('#firma'), fecha = $('#fecha'), aviso = $('#aviso'), cuenta = $('#cuenta');
  var EJEMPLO = msj.placeholder, dos = function (n) { return ('0' + n).slice(-2); }, iso = function (x) { return x.getFullYear() + '-' + dos(x.getMonth() + 1) + '-' + dos(x.getDate()); };
  var primero = new Date(); primero.setDate(primero.getDate() + 3);
  fecha.min = iso(primero); fecha.value = iso(primero);
  function larga(v) { var p = v.split('-'); return new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(+p[0], p[1] - 1, +p[2])).replace(',', ''); }
  w.AF.larga = larga; w.AF.iso = iso;
  function elegida() { return $('input[name=flor]:checked').value; }
  function cambiaFlor() {
    var id = elegida(), f = F[id], mini = $('.ficha input[value=' + id + '] + img');
    foto.src = $('.h-' + id + '>img').getAttribute('src') || mini.src; foto.width = f.w; foto.height = f.h;
    foto.className = 'e-' + id; if (!quieto) { void foto.offsetWidth; foto.classList.add('entra'); }
    escena.style.setProperty('--c', f.c);
  }
  function escribe() {
    var m = msj.value.trim(); texto.textContent = m || EJEMPLO; firmaV.textContent = firma.value.trim() || firma.placeholder;
    papel.classList.toggle('largo', (m || EJEMPLO).length > 88);
    var q = 150 - msj.value.length; cuenta.textContent = !msj.value ? 'Hasta 150 letras' : q === 1 ? 'Te queda 1 letra' : 'Te quedan ' + q + ' letras';
  }
  function revisaFecha() {
    var mal = !fecha.value || fecha.value < fecha.min; aviso.classList.toggle('mal', mal); fecha.setAttribute('aria-invalid', mal);
    aviso.textContent = mal ? 'Elige un día a partir del ' + larga(fecha.min) + '. Necesitamos 3 días.' : 'Tus flores, listas para el ' + larga(fecha.value) + '.';
    return !mal;
  }
  $$('input[name=flor]').forEach(function (i) { i.addEventListener('change', cambiaFlor); });
  msj.addEventListener('input', escribe); firma.addEventListener('input', escribe); fecha.addEventListener('change', revisaFecha);
  forma.addEventListener('submit', function (e) {
    e.preventDefault(); if (!revisaFecha()) { fecha.focus(); return; }
    var m = msj.value.trim(), s = firma.value.trim(), q = $('#para').value.trim();
    var t = "Hola, Amelie Flower's. Quiero pedir " + F[elegida()].p + ' para el ' + larga(fecha.value) + '.\n' + (q ? 'Son para ' + q + '.\n' : '') + (m ? 'La carta que diga: "' + m + '"' : 'La carta la escribimos juntos.') + (s ? '\nFirma: ' + s : '') + '\n¿Me das precio y disponibilidad?';
    w.open('https://wa.me/' + w.AF.wa + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });
  cambiaFlor(); escribe(); revisaFecha(); medir();
})();
