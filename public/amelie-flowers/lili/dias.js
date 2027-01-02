/* Sección "Tres días para abrir": la lili abre con el scroll y usa el nombre, el día y la carta del pedido.
   La flor en 3D se carga hasta que la persona se acerca a esta parte de la página. */
(function () {
  'use strict';
  const d = document, w = window, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const sec = $('#lili'), AF = w.AF, E = w.LiliEnlace; if (!sec || !E) return;
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), May = s => s[0].toUpperCase() + s.slice(1);
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, celular = matchMedia('(max-width:560px),(max-width:820px) and (orientation:portrait)');

  /* ---------- lo que la persona escribió en el pedido ---------- */
  const para = $('#para'), espejo = $('#lili-nombre'), msj = $('#mensaje'), firma = $('#firma'), fecha = $('#fecha');
  const pedido = () => ({ nombre: para.value.trim(), fecha: fecha.value && fecha.value >= fecha.min ? fecha.value : fecha.min, carta: msj.value.trim(), firma: firma.value.trim() });
  const ejemplo = p => ({ nombre: p.nombre || 'Mamá', fecha: p.fecha, carta: p.carta || msj.placeholder, firma: p.firma || (p.carta ? '' : firma.placeholder) });
  const enlace = p => AF.lili + '#' + E.guarda(p);

  /* ---------- fechas: hoy y los tres días del final ---------- */
  const hoy = new Date(new Date().setHours(0, 0, 0, 0)), linea = $('#lili-dias'), lista = $('ol', linea);
  const suma = (f, n) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n), semana = f => f.toLocaleDateString('es-MX', { weekday: 'long' });
  const lejos = f => f - suma(hoy, 6) > 0, dia = f => semana(f) + (lejos(f) ? ' ' + f.getDate() : '');
  lista.innerHTML = [0, 1, 2, 3].map(i => `<li><button type="button" data-i="${i}"></button></li>`).join('') + '<i></i>';
  const pasa = $('i', lista), botones = $$('button', lista);
  function fechas(v) {
    const p = v.split('-'), fin = new Date(+p[0], p[1] - 1, +p[2]), f = [hoy, suma(fin, -2), suma(fin, -1), fin];
    $$('[data-dia]', sec).forEach(e => { const i = +e.dataset.dia; e.textContent = i ? 'El ' + dia(f[i]) : 'Hoy, ' + semana(hoy) + ','; });
    botones.forEach((b, i) => { b.textContent = i ? May(semana(f[i]).slice(0, 3)) + (lejos(f[i]) ? ' ' + f[i].getDate() : '') : 'Hoy'; b.setAttribute('aria-label', May(i ? AF.larga(AF.iso(f[i])) : 'hoy')); });
  }

  /* ---------- la carta, letra por letra ---------- */
  const carta = $('#lili-carta'), hoja = $('.papel', carta), leida = $('.oculto', carta);
  const letras = (el, t, k) => { el.textContent = ''; [...t].forEach((c, i) => { const s = d.createElement('span'); s.textContent = c; s.style.transitionDelay = (k + i) * 22 + 'ms'; el.append(s); }); return k + [...t].length; };
  new IntersectionObserver(e => e.forEach(x => carta.classList.toggle('escrita', x.isIntersecting)), { threshold: .5 }).observe(carta);

  /* ---------- la flor ---------- */
  const cielo = $('#lili-cielo'), lienzo = $('canvas', cielo), sol = $('.lili-sol', cielo), pasos = $$('.lili-paso', sec), titulos = [$('.lili-llega h3', sec), $('#su-lili h3')], frases = $$('.lili-llega h3,.lili-llega>p', sec), barra = $('#barra'), boton = $('#lili-pasar');
  const LLEGA = 4, NOCHE = [53, 9, 31], VINO = [112, 22, 66], mezcla = (t, o) => 'rgb(' + NOCHE.map((a, i) => Math.round(a + (VINO[i] - a) * t)).join(' ') + '/' + o + ')';
  let L = null, llaves = [], tit = [0, 0], altos = [], sueltos = [], pie = .4, meta = 0, va = 0, turno = 0, suelta = false, cerca = false, dist = 5, cx = 0, cy = 0, alto = 800, tope = 0, abajo = 54, subeA = 0, subeB = 0, medidas = '', nitidez = Math.min(2, w.devicePixelRatio || 1), lento = 0, antes = 0;

  function encuadra() {
    const an = cielo.clientWidth, al = cielo.clientHeight, a = an / al, v = w.innerHeight; alto = al;
    if (celular.matches) {
      const arriba = sec.getBoundingClientRect().top, b = boton.getBoundingClientRect().bottom - arriba;
      tope = parseFloat(getComputedStyle(linea).top) + lista.offsetHeight + 8;
      dist = Math.max(5.2, 2.36 / (.4617 * a), 1.48 / (.4617 * Math.max(.28, (v - tope - 300) / al))); cx = 0;
      const m = .4617 * dist; subeA = .8 + m * (Math.max(.5, (b + 26) / al) - .5); subeB = 1 + m * (tope / al - .5);
      pie = tope / al + 1.48 / m; abajo = Math.max(54, pie * 100 + 3); sec.style.setProperty('--pie', pie); sol.style.setProperty('--fx', '50%'); sol.style.setProperty('--fy', (tope / al + .6 / m) * 100 + '%');
    } else {
      dist = Math.max(4.9, 7.45 / a); cx = -.16 - .36 * a; cy = .03 + .4617 * dist * barra.offsetHeight / 2 / al;
      sol.style.setProperty('--fx', 50 - 100 * cx / (.4617 * dist * a) + '%'); sol.style.setProperty('--fy', '48%');
    }
    const m = an + 'x' + al + '@' + nitidez; if (L && m !== medidas) { medidas = m; L.medida(an, al, nitidez); }
  }
  /* en celular la flor sube al empezar los días y el tallo se desvanece donde va el texto */
  function camara(y) {
    if (!L) return; if (!celular.matches) return L.mira(0, .2, dist, cx, cy);
    const t = lim(y / llaves[1].y), k = t * t * (3 - 2 * t), f = lim((y - llaves[3].y) / (llaves[4].y - llaves[3].y)), g = lim((y - llaves[4].y) / (llaves[5].y - llaves[4].y)), p = (q, r) => (q - r) / alto * 100 - 12.5;
    L.mira(0, .16, dist, 0, subeA + (subeB - subeA) * k);
    const a = p(tit[0], llaves[4].y); lienzo.style.setProperty('--m', Math.min(104 - (104 - abajo) * k + (a - abajo) * f + (p(tit[1], llaves[5].y) - a) * g, Math.max(p(tit[1], y), 12)) + '%');
  }
  function mide() {
    encuadra(); const v = w.innerHeight, b = sec.getBoundingClientRect().top;
    llaves = pasos.map((p, i) => {
      const r = p.getBoundingClientRect(), y = r.top - b, sobra = r.height - v;
      return { y: !i ? 0 : celular.matches ? (i < LLEGA ? y + sobra : i === LLEGA ? y + Math.max(0, sobra) : y) : y + Math.min(r.height, v * 1.2) / 2 - v / 2, o: +(p.dataset.abre || 0) };
    });
    tit = titulos.map(h => h.getBoundingClientRect().top - b); altos = frases.map(h => h.getBoundingClientRect().top - b);
    sueltos = pasos.slice(LLEGA).map(p => [p.firstElementChild.getBoundingClientRect().top - b, p.lastElementChild.getBoundingClientRect().bottom - b]); lee(true);
  }
  function lee(ya) {
    const r = sec.getBoundingClientRect(), y = -r.top; let k = 0; while (k < llaves.length - 2 && y >= llaves[k + 1].y) k++;
    const A = llaves[k], B = llaves[k + 1], t = lim((y - A.y) / Math.max(1, B.y - A.y)), n = lim(k + t - 1, 0, 3);
    if (y < llaves[5].y - w.innerHeight * .5) suelta = false;
    if (!suelta) meta = A.o + (B.o - A.o) * t;
    linea.dataset.d = Math.round(n); pasa.style.left = `calc(22px + (100% - 44px) * ${n / 3})`; pasa.style.rotate = n * 240 + 'deg';
    const s = lim((n - 2.35) / .55), claro = s > .55, dentro = r.top < 36 && r.bottom > barra.offsetHeight + 1;
    sol.style.clipPath = `circle(${s * s * 150}vmax at var(--fx,64%) var(--fy,48%))`; cielo.style.background = mezcla(lim(n / 2.4), 1); cielo.style.setProperty('--abre', meta); sec.classList.toggle('clara', claro);
    barra.classList.toggle('noche', dentro && !claro); barra.classList.toggle('lima', dentro && claro); if (dentro) barra.style.setProperty('--cielo', mezcla(lim(n / 2.4), .996));
    const inicio = k === 0 && t < .6; cielo.classList.toggle('inicio', inicio); const v = w.innerHeight;
    /* los textos sin tarjeta no se enciman: en computadora se esconde la línea de días mientras pasan; en celular se desvanecen al llegar a la flor */
    linea.classList.toggle('fuera', inicio || (k >= llaves.length - 2 && y > B.y - v * .5) || (!celular.matches && sueltos.some(s => s[0] - y < v - 16 && s[1] - y > v - 96)));
    frases.forEach((e, i) => { e.style.opacity = celular.matches ? lim((altos[i] - y - pie * alto + 36) / 70) : ''; });
    camara(y); if (ya || quieto) va = meta; pide();
  }
  function pide() { if (!turno && L && cerca) turno = requestAnimationFrame(cuadro); }
  function cuadro(t) {
    turno = 0; va += (meta - va) * .16; if (Math.abs(meta - va) < .0006) va = meta; L.abrir(va); L.pinta();
    /* si el celular va lento, la flor se dibuja con menos puntos */
    const ms = t - antes; antes = t; if (ms < 200) lento = ms > 34 ? lento + 1 : Math.max(0, lento - 1); if (lento > 14 && nitidez > 1.25) { lento = 0; nitidez = 1.25; encuadra(); }
    if (va !== meta) pide();
  }
  let junta = 0; const alMover = () => { if (!junta) junta = requestAnimationFrame(() => { junta = 0; lee(); }); };

  /* ---------- viajes: pasar los días solo o ir a uno ---------- */
  const ve = (i, s) => AF.ir(sec.getBoundingClientRect().top + w.scrollY + llaves[i].y, s);
  boton.addEventListener('click', () => ve(LLEGA, 9));
  lista.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ve(+b.dataset.i + 1, 1); });
  function otra() {
    const abre = () => { suelta = true; if (quieto) { va = meta = 1; return pide(); } const t0 = performance.now(), f = t => { if (!suelta) return; const k = lim((t - t0) / 3600); va = meta = k * k * (3 - 2 * k); pide(); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    /* en celular primero regresa a donde la flor se ve completa */
    if (celular.matches && Math.abs(sec.getBoundingClientRect().top + llaves[5].y) > 8) { ve(5, .5); setTimeout(abre, quieto ? 0 : 560); } else abre();
  }

  /* ---------- nombre, color y enlace ---------- */
  const cual = $('#lili-cual'), nota = $('#para-nota'), manda = $('#lili-manda'), ver = $('#lili-ver'), copia = $('#lili-copia'), sigue = $('#sigue');
  $('#lili-ejemplos').innerHTML = ['Mamá', 'Abuela', 'Amiga', 'Hermana', 'Novia', 'Maestra'].map(n => `<button type="button">${n}</button>`).join('');
  function pon() {
    const p = pedido(), x = ejemplo(p), cuando = AF.larga(x.fecha);
    fechas(x.fecha); $$('.lili-quien', sec).forEach(e => { e.textContent = x.nombre; });
    letras($('.firma', hoja), x.firma, letras($('p', hoja), x.carta, 0)); hoja.classList.toggle('largo', x.carta.length > 88); leida.textContent = x.carta + ' ' + x.firma;
    /* sin 3D se ven fotos fijas, así que no se dice de qué color es */
    const color = cielo.classList.contains('fija') ? '' : ' es ' + E.color(x.nombre);
    nota.textContent = p.nombre ? `La lili de ${p.nombre}${color || ' está lista'}. Está aquí abajo.` : 'Con ese nombre sale su lili, aquí abajo.';
    cual.textContent = p.nombre ? `La lili de ${p.nombre}${color ? color + '. Abre' : ' abre'} el ${cuando}${p.carta ? ' con tu carta.' : '.'}` : 'Escribe un nombre y sale su lili.';
    ver.href = enlace(x).replace('#', '?previa#'); if (L) { L.nombre(x.nombre); pide(); }
  }
  const pideNombre = e => { e.preventDefault(); cual.textContent = 'Primero escribe para quién son las flores.'; espejo.focus(); };
  manda.addEventListener('click', e => {
    const p = pedido(); if (!p.nombre) return pideNombre(e);
    manda.href = 'https://wa.me/?text=' + encodeURIComponent(`${p.nombre}, te mandé unas flores, pero todavía no abren. Asómate cada día a ver cómo van: ${enlace(p)}`);
  });
  copia.addEventListener('click', async e => {
    const p = pedido(); if (!p.nombre) return pideNombre(e);
    try { await navigator.clipboard.writeText(enlace(p)); } catch (x) { const t = d.createElement('textarea'); t.value = enlace(p); t.style.cssText = 'position:fixed;opacity:0'; d.body.append(t); t.select(); d.execCommand('copy'); t.remove(); }
    copia.textContent = 'Enlace copiado'; setTimeout(() => { copia.textContent = 'Copiar enlace'; }, 2400);
  });
  let esp = 0; const pronto = () => { clearTimeout(esp); esp = setTimeout(pon, 140); };
  para.addEventListener('input', () => { espejo.value = para.value; pronto(); }); espejo.addEventListener('input', () => { para.value = espejo.value; pronto(); });
  [msj, firma, fecha].forEach(e => { e.addEventListener('input', pronto); e.addEventListener('change', pronto); });
  $('#lili-ejemplos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { para.value = espejo.value = b.textContent; pon(); otra(); } });
  $('#forma').addEventListener('submit', () => { sigue.hidden = false; });

  /* ---------- arranque ---------- */
  const carga = u => new Promise((ok, mal) => { const s = d.createElement('script'); s.src = u; s.onload = ok; s.onerror = mal; d.head.append(s); });
  async function prepara() {
    try { await carga(AF.lili + 'three-lili.min.js'); await carga(AF.lili + 'lili.js'); L = w.Lili(lienzo, { nombre: ejemplo(pedido()).nombre }); cielo.classList.add('viva'); mide(); }
    catch (e) { L = null; cielo.classList.add('fija'); pon(); }
  }
  const mira = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { mira.disconnect(); prepara(); } }, { rootMargin: '140% 0px' }); mira.observe(sec);
  new IntersectionObserver(e => { cerca = e[e.length - 1].isIntersecting; if (cerca) lee(true); }, { rootMargin: '10% 0px' }).observe(sec);
  espejo.value = para.value; pon(); mide();
  w.addEventListener('scroll', alMover, { passive: true }); w.addEventListener('resize', mide); w.addEventListener('load', mide); new ResizeObserver(mide).observe(sec); if (d.fonts && d.fonts.ready) d.fonts.ready.then(mide);
})();
