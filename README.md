# La Toma de Zacatecas, 1914

Relato con mapas de la batalla del 23 de junio de 1914: del Porfiriato a la caída de Huerta, la toma de la ciudad hora por hora y sus consecuencias.

**Ver el sitio:** https://josuehmuro.github.io/toma_de_zacatecas/

## Verlo en tu computadora

Abre `site/index.html` en el navegador, o sírvelo:

```
cd site
python -m http.server 8000
```

y entra a http://127.0.0.1:8000. Necesita internet (mapas, tipografías y librerías se cargan en línea).

## Editar

- Textos y pasos del relato: `site/js/story.js`
- Coordenadas (aproximadas): `site/js/geo.js`
- Créditos y licencias de las imágenes: `data/creditos.csv`
- Fuentes históricas: `recursos/`
- Tras cambiar CSS o JS, sube el número `?v=` de sus enlaces en `site/index.html` para que los navegadores no usen la versión vieja.

## Publicar

Cada push a `main` publica `site/` en GitHub Pages (*Settings → Pages → Source: GitHub Actions*).
