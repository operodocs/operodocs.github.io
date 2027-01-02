/* El enlace de cada lili. El nombre, la fecha, la carta y la firma viajan dentro del enlace, después del #.
   Esa parte se queda en el navegador: no se manda ni se guarda en ningún servidor. Solo usa letras y números para que WhatsApp no lo corte.
   Uso: LiliEnlace.guarda({ nombre, fecha: '2027-01-04', carta, firma }) y LiliEnlace.lee(codigo), que da null si llegó incompleto. */
(function (w) {
  'use strict';
  const A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', N = A.length;
  const T = ' eaosnrlidutcmpbqghvyfjzxkwñáéíóúü.,!¡?¿\n-\'":;()0123456789', MAYUS = T.length, FIN = MAYUS + 1, OTRA = MAYUS + 2;
  const CERO = Date.UTC(2026, 0, 1) / 864e5;
  const num = (n, k) => { const r = []; while (k--) { r.unshift(n % N); n = Math.floor(n / N); } return r; };
  const val = a => a.reduce((s, x) => s * N + x, 0);
  const revisa = a => num(a.reduce((h, x) => (h * 37 + x + 1) % (N * N), 7), 2);
  const arregla = t => (t || '').normalize('NFC').replace(/\r\n?/g, '\n').trim();
  const letras = t => {
    const r = [];
    for (const c of arregla(t)) {
      const i = T.indexOf(c), m = c.toLowerCase(), j = m !== c && m.length === 1 && m.toUpperCase() === c ? T.indexOf(m) : -1;
      if (i >= 0) r.push(i); else if (j >= 0) r.push(MAYUS, j); else r.push(OTRA, ...num(c.codePointAt(0), 4));
    }
    return r;
  };

  function guarda(p) {
    const f = p.fecha.split('-'), s = [...num(Date.UTC(+f[0], f[1] - 1, +f[2]) / 864e5 - CERO, 3), ...letras(p.nombre), FIN, ...letras(p.carta), FIN, ...letras(p.firma)];
    return [...s, ...revisa(s)].map((x, i) => A[(x + 11 + 23 * i) % N]).join('');
  }
  function lee(codigo) {
    const s = [...(codigo || '')].map((c, i) => { const x = A.indexOf(c); return x < 0 ? -1 : (((x - 11 - 23 * i) % N) + N) % N; });
    if (s.length < 7 || s.includes(-1)) return null;
    const r = s.splice(-2), q = revisa(s); if (r[0] !== q[0] || r[1] !== q[1]) return null;
    const partes = ['']; let i = 3;
    while (i < s.length) {
      const x = s[i++];
      if (x === FIN) partes.push('');
      else if (x === MAYUS) partes[partes.length - 1] += (T[s[i++]] || '').toUpperCase();
      else if (x === OTRA) { partes[partes.length - 1] += String.fromCodePoint(Math.min(val(s.slice(i, i + 4)), 0x10FFFF)); i += 4; }
      else partes[partes.length - 1] += T[x] || '';
    }
    return partes.length === 3 ? { fecha: new Date((val(s.slice(0, 3)) + CERO) * 864e5).toISOString().slice(0, 10), nombre: partes[0], carta: partes[1], firma: partes[2] } : null;
  }

  /* cada nombre da siempre la misma lili; lili.js usa estas mismas cuentas */
  const COLORES = ['coral', 'rosa con orilla blanca', 'blanca', 'durazno', 'fucsia', 'amarilla'];
  const limpia = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '') || 'amelie';
  const semilla = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const azar = n => () => { n |= 0; n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const sorteo = nombre => azar(semilla(limpia(nombre)));
  w.LiliEnlace = { guarda, lee, sorteo, azar, color: n => COLORES[Math.floor(sorteo(n)() * COLORES.length)] };
})(typeof window === 'undefined' ? globalThis : window);
