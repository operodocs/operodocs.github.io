# Sitio web de Opero Docs (v2)

Hecho con herramientas gratuitas con licencia MIT: Astro, Tailwind CSS, Motion y Lenis. Fuente Inter (OFL).

- Textos, precios y contacto: `src/data/contenido.js`.
- `public/amelie-flowers/`: muestra de página web para Amelie Flower's. No está enlazada desde el sitio y lleva `noindex`. Fotos de su Instagram; Lenis (MIT) y fuentes OFL incluidos en la carpeta.
- Secciones: `src/components/`. Animaciones: `src/scripts/animaciones.js`.
- Respeta "reducir movimiento" del celular o la computadora.

```bash
npm install
npm run dev      # vista local en http://localhost:4321
npm run build    # genera dist/ (HTML estático)
```

## Publicación

El sitio se publica solo en https://operodocs.github.io cada vez que se sube un cambio a la rama main (GitHub Actions, archivo .github/workflows/deploy.yml).

Si después se compra un dominio (por ejemplo operodocs.com), se conecta en Settings → Pages → Custom domain, sin costo extra de GitHub.
