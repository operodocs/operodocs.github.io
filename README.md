# Sitio web de Opero Docs (v2)

Hecho con herramientas gratuitas con licencia MIT: Astro, Tailwind CSS, Motion y Lenis. Fuente Inter (OFL).

- Textos, precios y contacto: `src/data/contenido.js`.
- `public/amelie-flowers/`: muestra de página web para Amelie Flower's. No está enlazada desde el sitio y lleva `noindex`. Fotos de su Instagram; Lenis (MIT), Three.js (MIT) y fuentes OFL incluidos en la carpeta. En `lili/` está la lili en 3D que abre en tres días y la página que ve quien recibe las flores: el nombre, la fecha y la carta viajan dentro del enlace, después del `#`, y no se guardan en ningún servidor.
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
