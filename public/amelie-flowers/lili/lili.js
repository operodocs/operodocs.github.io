/* Una lili en 3D que abre poco a poco. Sus colores y su forma salen de un nombre. Necesita enlace.js y three-lili.min.js (Three.js, licencia MIT).
   Uso: const l = Lili(canvas); l.nombre('Sofía'); l.abrir(0..1); l.pinta(); */
(function (w) {
  'use strict';
  const T = w.THREE, V = T.Vector3, PI = Math.PI;
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mez = (a, b, t) => a + (b - a) * t;
  const suave = (x, a = 0, b = 1) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const { sorteo, azar } = w.LiliEnlace;

  /* petalo, orilla, centro, garganta, pecas, polen */
  const COLORES = [
    { n: 'coral', p: '#E0405E', o: '#F0808C', c: '#A81640', g: '#F3D79A', f: '#7E0E30', a: '#5E1F1C' },
    { n: 'rosa y blanco', p: '#F07BA4', o: '#FFF1F3', c: '#CF1E64', g: '#E3EDA0', f: '#A3124F', a: '#8A3A14' },
    { n: 'blanca', p: '#FFF7EE', o: '#FFFFFF', c: '#F3E7B6', g: '#D5E58B', f: '#D9A6B5', a: '#A4561A' },
    { n: 'durazno', p: '#FFAE7A', o: '#FFD9B8', c: '#F0743F', g: '#FBE7A0', f: '#B4431F', a: '#6B2A14' },
    { n: 'fucsia', p: '#C4246B', o: '#EE7FAE', c: '#8A1049', g: '#F2C7B0', f: '#6A0A38', a: '#4A1712' },
    { n: 'amarilla', p: '#FFD95A', o: '#FFEFA8', c: '#F2B32C', g: '#CFE07A', f: '#B9702A', a: '#7A3A12' }
  ];
  const NU = 20, NS = 64;

  function textura(r, k, dorso, pecas) {
    const W = 384, H = 768, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); let g;
    /* s = 0 abajo (base) ; s = 1 arriba (punta) */
    x.fillStyle = k.p; x.fillRect(0, 0, W, H);
    g = x.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, k.o); g.addColorStop(.2, k.o + '66'); g.addColorStop(.42, k.p + '00'); g.addColorStop(.58, k.p + '00'); g.addColorStop(.8, k.o + '66'); g.addColorStop(1, k.o);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    g = x.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, k.o); g.addColorStop(1, k.o + '00'); x.globalAlpha = .55; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
    /* nervio y venas */
    g = x.createLinearGradient(W * .3, 0, W * .7, 0); g.addColorStop(0, k.c + '00'); g.addColorStop(.5, k.c); g.addColorStop(1, k.c + '00');
    x.globalAlpha = dorso ? .5 : .8; x.fillStyle = g; x.beginPath(); x.moveTo(W * .5, H * .03); x.quadraticCurveTo(W * .74, H * .6, W * .6, H); x.lineTo(W * .4, H); x.quadraticCurveTo(W * .26, H * .6, W * .5, H * .03); x.fill(); x.globalAlpha = 1;
    for (let i = 0; i < 84; i++) {
      const u = (i + r()) / 84 * 2 - 1, d = Math.abs(u);
      x.strokeStyle = i % 2 ? k.c : k.o; x.globalAlpha = .05 + .09 * r(); x.lineWidth = .8 + r() * 2;
      x.beginPath(); x.moveTo(W * (.5 + u * .2), H); x.bezierCurveTo(W * (.5 + u * .46), H * .7, W * (.5 + u * .5), H * .36, W * (.5 + u * .05), H * .01 + d * 20); x.stroke();
    }
    x.globalAlpha = 1;
    for (let i = 0; i < 70; i++) { const cx = r() * W, cy = r() * H, ra = 20 + r() * 90; g = x.createRadialGradient(cx, cy, 0, cx, cy, ra); const t = i % 2 ? k.c : k.o; g.addColorStop(0, t + '2a'); g.addColorStop(1, t + '00'); x.fillStyle = g; x.save(); x.translate(cx, cy); x.scale(.5, 1.7); x.translate(-cx, -cy); x.fillRect(cx - ra, cy - ra, ra * 2, ra * 2); x.restore(); }
    if (!dorso) {
      g = x.createLinearGradient(0, H, 0, H * .56); g.addColorStop(0, k.g); g.addColorStop(1, k.g + '00'); x.globalAlpha = .75; x.fillStyle = g; x.beginPath(); x.moveTo(W * .44, H); x.quadraticCurveTo(W * .48, H * .75, W * .5, H * .56); x.quadraticCurveTo(W * .52, H * .75, W * .56, H); x.fill(); x.globalAlpha = 1;
      g = x.createLinearGradient(0, H, 0, H * .7); g.addColorStop(0, k.g); g.addColorStop(.45, k.g + 'aa'); g.addColorStop(1, k.g + '00'); x.fillStyle = g; x.fillRect(0, H * .7, W, H * .3);
      g = x.createLinearGradient(0, H, 0, H * .78); g.addColorStop(0, '#3E0A1ACC'); g.addColorStop(.35, '#5A102666'); g.addColorStop(1, '#5A102600'); x.fillStyle = g; x.fillRect(0, H * .78, W, H * .22);
      for (let i = 0; i < pecas; i++) {
        const s = .1 + .5 * Math.pow(r(), .8), u = (r() * 2 - 1) * (.72 - s * .35), t = 2.2 + r() * 4.2 * (1 - s * .7);
        x.fillStyle = k.f; x.globalAlpha = .55 + .4 * r(); x.beginPath(); x.ellipse(W * (.5 + u * .5), H * (1 - s), t * .8, t * 1.35, 0, 0, 7); x.fill();
      }
      x.globalAlpha = 1;
    }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function texturaVerde() {
    const W = 256, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    let g = x.createLinearGradient(0, H, 0, 0); g.addColorStop(0, '#6F9A1F'); g.addColorStop(.55, '#A9C63B'); g.addColorStop(.93, '#B7CC55'); g.addColorStop(1, '#6A3A2C'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#E5EDA0'); g.addColorStop(.16, '#E5EDA000'); g.addColorStop(.38, '#5F8A1800'); g.addColorStop(.5, '#5F8A18'); g.addColorStop(.62, '#5F8A1800'); g.addColorStop(.84, '#E5EDA000'); g.addColorStop(1, '#E5EDA0'); x.globalAlpha = .7; x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 15; i++) { const u = (i + .5) / 15 * 2 - 1; x.globalAlpha = .28; x.strokeStyle = i % 2 ? '#F2F6BE' : '#567D14'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(W * (.5 + u * .3), H); x.bezierCurveTo(W * (.5 + u * .5), H * .6, W * (.5 + u * .5), H * .4, W * (.5 + u * .2), 0); x.stroke(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function relieve() {
    const W = 512, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H);
    for (let i = 0; i < W; i++) { const u = i / W * 2 - 1, v = 128 + 52 * Math.sin(u * 62) * (1 - .3 * Math.abs(u)) + 24 * Math.sin(u * 131 + 1); for (let j = 0; j < H; j++) { const k = (j * W + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255; } }
    x.putImageData(d, 0, 0); return new T.CanvasTexture(c);
  }

  /* un petalo: malla que se recalcula segun cuanto ha abierto */
  function petalo(interno, ang, r) {
    const g = new T.BufferGeometry(), n = (NU + 1) * (NS + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), ix = [];
    for (let j = 0; j <= NS; j++) for (let i = 0; i <= NU; i++) { const k = j * (NU + 1) + i; uv[k * 2] = i / NU; uv[k * 2 + 1] = j / NS; if (j < NS && i < NU) ix.push(k, k + 1, k + NU + 1, k + 1, k + NU + 2, k + NU + 1); }
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(ix);
    const z = { d: r(), a: r() * 2 - 1, b: r() * 2 - 1, f: r() * 6.28, t: r() * 2 - 1 };
    const pb = interno ? 1.02 : .8, perf = s => Math.pow(s + .05, pb) * Math.pow(Math.max(0, 1 - s), interno ? .84 : .74) * (1 - .3 * Math.pow(s, 7)) + .004 * (1 - s), pm = (() => { let m = 0; for (let i = 0; i <= 100; i++) m = Math.max(m, perf(i / 100)); return m; })();
    return { g, hacer(o, q) {
      const W0 = (interno ? .208 : .152) * q.ancho, r0 = interno ? .03 : .036, rm = interno ? .098 : .108;
      const ca = Math.cos(ang), sa = Math.sin(ang); let R = r0, Y = 0;
      for (let j = 0; j <= NS; j++) {
        const s = j / NS, e = suave((o * 1.55 - (1 - s) * .34 - z.d * .12 - (interno ? .07 : 0)) / 1.05), e2 = suave(o * 1.25 - .25 - z.d * .1 - (interno ? .05 : 0));
        const fc = (rm - r0) * PI * Math.cos(PI * s) * 1.0 - .016;
        const fo = interno ? mez(.24, .4, e2) + mez(.34, 1.0, e2) * s + e2 * (.7 * q.curva + .2 * z.a) * s * s * s : mez(.3, .5, e2) + mez(.42, 1.1, e2) * s + e2 * (1.0 * q.curva + .24 * z.a) * s * s * s;
        const f = mez(fc, fo + .07 * z.b, e), sf = Math.sin(f), cf = Math.cos(f);
        if (j) { R += sf / NS; Y += cf / NS; }
        const wd = W0 * perf(s) / pm, rc = r0 + (rm - r0) * Math.sin(PI * s) + .002;
        let k = mez(Math.min(1 / rc, 1.75 / Math.max(wd, .004)), mez(2.6, -1.9, suave(s, .05, .95)) + .5 * z.b, e); if (Math.abs(k) < .02) k = .02;
        const tor = .22 * z.t * e * s;
        for (let i = 0; i <= NU; i++) {
          const u = i / NU * 2 - 1, a = u * wd, ka = k * a; let lat = Math.sin(ka) / k, nor = (Math.cos(ka) - 1) / k;
          nor -= Math.sin(PI * lim(s * 1.05)) * (.013 * Math.exp(-(u * u) / .02) * mez(.35, 1, e) + e2 * .03 * Math.exp(-(u * u) / .12)); nor += e2 * .006 * Math.sin(u * 9 + z.f) * Math.sin(PI * s);
          const au = Math.abs(u); nor += e2 * q.onda * .036 * au * au * au * Math.sin(s * 19 + z.f + (u > 0 ? 1.1 : 0)) * suave(s, .12, .4) * suave(1 - s, .02, .2);
          const l2 = lat * Math.cos(tor) - nor * Math.sin(tor), n2 = lat * Math.sin(tor) + nor * Math.cos(tor);
          const rr = R + n2 * cf, yy = Y - n2 * sf, p = (j * (NU + 1) + i) * 3;
          pos[p] = rr * ca - l2 * sa; pos[p + 1] = yy; pos[p + 2] = rr * sa + l2 * ca;
        }
      }
      g.attributes.position.needsUpdate = true; g.computeVertexNormals();
    } };
  }
  function hoja(l, a, curva, giro) {
    const g = new T.BufferGeometry(), nu = 8, ns = 30, pos = [], uv = [], ix = []; let R = 0, Y = 0;
    for (let j = 0; j <= ns; j++) { const s = j / ns, f = .35 + curva * s; if (j) { R += Math.sin(f) * l / ns; Y += Math.cos(f) * l / ns; } const wd = a * Math.pow(s + .03, .6) * Math.pow(Math.max(0, 1 - s), .95) * 1.95 + .0015;
      for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, n = .32 * wd * (u * u - .4) - .02 * (1 - s) * Math.exp(-u * u / .03), t = giro * s, x = u * wd; pos.push(R - n * Math.cos(f) + x * Math.sin(t) * .5, Y + n * Math.sin(f), x * Math.cos(t)); uv.push(i / nu, s); if (j < ns && i < nu) { const k = j * (nu + 1) + i; ix.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); } } }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  }

  w.Lili = function (lienzo, op = {}) {
    const ren = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, preserveDrawingBuffer: !!op.foto });
    ren.toneMapping = T.NeutralToneMapping; ren.toneMappingExposure = 1.0; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap;
    const esc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 30), pm = new T.PMREMGenerator(ren);
    const ambiente = () => { esc.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; }; ambiente(); esc.environmentIntensity = .3;
    /* si el celular suelta la tarjeta gráfica y la regresa, se vuelve a pintar */
    lienzo.addEventListener('webglcontextrestored', () => { ambiente(); ren.render(esc, cam); });
    const sol = new T.DirectionalLight('#FFF0E0', 3.7); sol.position.set(-2.4, 4.2, 3.4); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.0006; sol.shadow.normalBias = .012; sol.shadow.radius = 5;
    Object.assign(sol.shadow.camera, { left: -1.7, right: 1.7, top: 1.7, bottom: -1.7, near: 1, far: 11 }); esc.add(sol, sol.target);
    const contra = new T.DirectionalLight('#FFB9D2', 2.3); contra.position.set(2.6, 1.6, -3.2); esc.add(contra);
    const cielo = new T.HemisphereLight('#FFE3EE', '#5A1838', .5); esc.add(cielo);

    const planta = new T.Group(), flor = new T.Group(), rel = relieve(), verde = texturaVerde(); esc.add(planta); planta.add(flor);
    const uV = { value: 1 };
    const mF = new T.MeshPhysicalMaterial({ side: T.FrontSide, roughness: .5, sheen: .22, sheenRoughness: .45, bumpMap: rel, bumpScale: .7, emissive: '#ffffff', emissiveIntensity: .07 });
    const mB = new T.MeshPhysicalMaterial({ side: T.BackSide, roughness: .52, sheen: .35, sheenRoughness: .5, bumpMap: rel, bumpScale: 1.5, emissive: '#ffffff', emissiveIntensity: .07 });
    mB.onBeforeCompile = s => { s.uniforms.mapV = { value: verde }; s.uniforms.uV = uV; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D mapV;uniform float uV;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat kv=smoothstep(0.,1.,uV*1.9-.45-abs(vMapUv.x-.5)*.9+.25*(1.-vMapUv.y));diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(mapV,vMapUv).rgb,kv);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-kv*.75;'); };
    const luz = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 1\nfor(int i=0;i<2;i++){float tr=max(0.,dot(-normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*diffuseColor.rgb*directionalLights[i].color*tr*.16;}\n#endif'); };
    mF.onBeforeCompile = luz; { const a = mB.onBeforeCompile; mB.onBeforeCompile = s => { a(s); luz(s); }; }
    const mVer = new T.MeshPhysicalMaterial({ color: '#5E8A22', roughness: .5, sheen: .3 }), mHoja = new T.MeshPhysicalMaterial({ color: '#4C7A20', roughness: .42, side: T.DoubleSide, sheen: .4, sheenColor: new T.Color('#DDEB8A') });
    const mFil = new T.MeshPhysicalMaterial({ color: '#F7D3B0', roughness: .5, emissive: '#F7B9A0', emissiveIntensity: .18 }), mAnt = new T.MeshStandardMaterial({ color: '#5E1F1C', roughness: .9 }), mPis = new T.MeshPhysicalMaterial({ color: '#E9D58C', roughness: .4 }), mEst = new T.MeshStandardMaterial({ color: '#7A2B33', roughness: .6 });
    const sombra = m => { m.castShadow = m.receiveShadow = true; return m; };

    let pet = [], est = [], q = { ancho: 1, curva: 1, onda: 1 }, abre = -1, k = COLORES[0], tex = [];
    const dentro = new T.Group(); flor.add(dentro);
    /* caliz y pedunculo */
    const cal = sombra(new T.Mesh(new T.SphereGeometry(.043, 20, 14), mVer)); cal.scale.set(1, .8, 1); cal.position.y = -.022; flor.add(cal);

    /* boton acompañante: petalos cerrados */
    const ext = new T.Group(); planta.add(ext);
    const botonV = (esca, pos, rot) => { const b = new T.Group(), r = azar(7), v = new T.MeshPhysicalMaterial({ map: verde, roughness: .48, bumpMap: rel, bumpScale: 1.4, side: T.DoubleSide, sheen: .3 }); for (let i = 0; i < 6; i++) { const p = petalo(i % 2 === 1, i * PI / 3, r); p.hacer(-.4, { ancho: 1, curva: 1, onda: 0 }); b.add(sombra(new T.Mesh(p.g, v))); } b.scale.setScalar(esca); b.position.copy(pos); b.rotation.set(...rot); ext.add(b); return b; };
    const tubo = (pts, ra) => sombra(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new V(...p))), 40, ra, 12), mVer));
    const cuello = new T.Group(); planta.add(cuello);

    function nombre(n) {
      const r = sorteo(n); k = COLORES[Math.floor(r() * COLORES.length)]; if (op.color != null) k = COLORES[op.color];
      q = { ancho: mez(.9, 1.14, r()), curva: mez(.7, 1.25, r()), onda: mez(.5, 1.5, r()) }; const pecas = Math.round(mez(0, 90, r() * r()) + (k.n === 'coral' ? 0 : 18));
      tex.forEach(t => t.dispose()); tex = [textura(r, k, false, pecas), textura(r, k, true, 0)];
      mF.map = mF.emissiveMap = tex[0]; mB.map = mB.emissiveMap = tex[1]; mF.sheenColor = new T.Color(k.o); mB.sheenColor = new T.Color(k.o); mAnt.color.set(k.a); mF.needsUpdate = mB.needsUpdate = true;
      pet.forEach(p => { p.g.dispose(); p.m.forEach(m => flor.remove(m)); }); pet = [];
      for (let i = 0; i < 6; i++) { const int = i % 2 === 1, p = petalo(int, i * PI / 3 + (r() - .5) * .12, r); p.m = [sombra(new T.Mesh(p.g, mF)), sombra(new T.Mesh(p.g, mB))]; p.m.forEach(m => { m.frustumCulled = false; flor.add(m); }); pet.push(p); }
      while (dentro.children.length) { const c = dentro.children.pop(); c.traverse(o => o.geometry && o.geometry.dispose()); } est = [];
      for (let i = 0; i < 6; i++) { const g = new T.Group(), a = i * PI / 3 + PI / 6 + (r() - .5) * .3, l = mez(.56, .66, r());
        const c = new T.CatmullRomCurve3([new V(.012, 0, 0), new V(.03, l * .35, 0), new V(.075, l * .7, 0), new V(.15, l, 0)]); g.add(sombra(new T.Mesh(new T.TubeGeometry(c, 24, .0085, 7), mFil)));
        const an = sombra(new T.Mesh(new T.SphereGeometry(.05, 14, 12), mAnt)); an.scale.set(.36, 1.12, .36); an.position.set(.155, l + .005, 0); an.rotation.set(PI / 2, 0, (r() - .5) * .8); g.add(an); g.rotation.y = a; dentro.add(g); est.push(g); }
      const p = new T.Group(), cp = new T.CatmullRomCurve3([new V(0, 0, 0), new V(.006, .35, .004), new V(.03, .74, .01)]); p.add(sombra(new T.Mesh(new T.TubeGeometry(cp, 24, .0135, 9), mPis)));
      for (let i = 0; i < 3; i++) { const e = sombra(new T.Mesh(new T.SphereGeometry(.0235, 12, 10), mEst)), a = i * 2.094; e.position.set(.03 + Math.cos(a) * .019, .745, .01 + Math.sin(a) * .019); e.scale.set(1, .7, 1); p.add(e); } dentro.add(p); est.push(p);
      const a = abre; abre = -1; abrir(a < 0 ? 0 : a); return k.n;
    }
    function abrir(o) {
      o = lim(o); if (Math.abs(o - abre) < .0004) return; abre = o;
      pet.forEach(p => p.hacer(o, q)); uV.value = 1 - suave(o, .04, .42);
      const d = suave(o, .3, .95); dentro.visible = o > .2; dentro.scale.set(mez(.25, 1, d), mez(.7, 1, d), mez(.25, 1, d));
      /* el boton mira arriba; al abrir se inclina hacia quien la ve */
      const t = suave(o, .1, 1); flor.rotation.set(mez(.1, .98, t), mez(0, .22, t), mez(-.1, .16, t)); flor.position.set(mez(.0, -.02, t), mez(-.18, .1, t), mez(0, .16, t));
      while (cuello.children.length) { const c = cuello.children.pop(); c.geometry.dispose(); }
      const e = new T.Euler().copy(flor.rotation), dir = new V(0, 1, 0).applyEuler(e), b = flor.position.clone(), c1 = b.clone().addScaledVector(dir, -.34);
      cuello.add(tubo([[b.x, b.y, b.z], [c1.x, c1.y, c1.z], [.1, -.86, -.12], [.13, -1.5, -.16], [.12, -2.6, -.2], [.1, -7, -.3]], .03));
    }
    /* hojas y botones de al lado */
    const hojas = [[1.05, .1, 1.5, .5, [.1, -.95, -.12], [0, .3, 0]], [.95, .09, 1.35, -.5, [.12, -1.12, -.14], [0, 2.9, 0]], [.8, .085, 1.6, .3, [.13, -1.42, -.15], [0, -1.2, 0]], [.85, .09, 1.2, .2, [.12, -1.5, -.15], [0, 4.0, 0]]];
    hojas.forEach(h => { const m = sombra(new T.Mesh(hoja(h[0], h[1], h[2], h[3]), mHoja)); m.position.set(...h[4]); m.rotation.set(...h[5]); ext.add(m); });
    ext.add(tubo([[.13, -1.3, -.15], [.34, -.86, -.3], [.5, -.42, -.42]], .021)); botonV(.62, new V(.5, -.43, -.42), [-.12, 0, -.24]);
    ext.add(tubo([[.13, -1.45, -.15], [-.2, -1.02, -.36], [-.43, -.66, -.5]], .018)); botonV(.5, new V(-.43, -.67, -.5), [-.1, 0, .3]);

    function medida(an, al, dpr) { ren.setPixelRatio(dpr || Math.min(2, w.devicePixelRatio || 1)); ren.setSize(an, al, false); cam.aspect = an / al; cam.updateProjectionMatrix(); }
    function mira(giro = 0, alto = .22, dist = 5.1, cx = 0, cy = -.02) { cam.position.set(Math.sin(giro) * dist + cx, alto * Math.min(dist, 6) * .5 + cy, Math.cos(giro) * dist); cam.lookAt(cx, cy, 0); }
    mira(); nombre(op.nombre || 'Sofía');
    return { nombre, abrir, medida, mira, pinta: () => ren.render(esc, cam), ren, esc, cam, planta, flor, sol, contra, cielo, colores: COLORES, get abierta() { return abre; }, get color() { return k.n; } };
  };
})(window);
