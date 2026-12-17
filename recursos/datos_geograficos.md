# Datos geográficos

Los datos se preparan en Python (`geopandas`, `rasterio`) y se exportan a GeoJSON / PMTiles en EPSG:4326.

## Bases

| Capa | Fuente | Uso |
|---|---|---|
| División estatal y municipal | INEGI, Marco Geoestadístico | Mapa nacional. Los límites son actuales, no de 1914: anotarlo en la página. |
| Relieve (MDE) | INEGI, Continuo de Elevaciones Mexicano (15 m) | Sombreado sepia y vista 3D de los cerros |
| Localidades y vialidades | INEGI, Red Nacional de Caminos | Referencias actuales |
| Ortofoto | INEGI | Comparativa con 1914 |
| OpenStreetMap | Geofabrik, México | Calles del centro histórico y nombres de cerros |
| Mancha urbana | OpenFreeMap (OSM): capa `landuse` | Ya en el sitio |
| Colonias Zacatecas–Guadalupe | INEGI, DCAH 2026, `32_zacatecas.zip` (capa `32as`, CCL ITRF2008) | Ya en el sitio: `scripts/colonias_inegi.py` → `site/data/colonias_zac_gpe.js` (621 polígonos, mun. 056 y 017) |
| Traza de 1914 | Plano histórico de la ciudad (Mapoteca Orozco y Berra, AHEZ) | Mostrar qué parte de la ciudad actual existía en 1914 |
| Ferrocarriles de 1914 | Digitalizar de cartografía histórica | Torreón–Calera–Zacatecas–Aguascalientes–México; Saltillo; ruta de Obregón |

## Capas a digitalizar

| Archivo | Geometría | Atributos |
|---|---|---|
| `nacional_avances_1913_1914.geojson` | líneas | `ejercito`, `fecha_ini`, `fecha_fin`, `fuente` |
| `nacional_batallas.geojson` | puntos | `nombre`, `fecha`, `ganador`, `fuente` |
| `zac_cerros.geojson` | polígonos | `cerro` (bufa, grillo, loreto, sierpe, tierra_negra, el_padre, el_refugio, cinco_senores, la_pila, la_encantada, creston_chino), `linea` (interior, exterior), `mando_federal`, `hora_caida`, `tomado_por`, `fuente` |
| `zac_baterias.geojson` | puntos | `bando`, `ubicacion` (vetagrande, morelos, loreto, tierra_negra, san_antonio, cieneguilla…), `fecha`, `piezas`, `fuente` |
| `zac_brigadas_23jun.geojson` | líneas | `brigada`, `jefe`, `bando` (`div_norte`, `div_centro_durango`, `federal`), `hora_ini`, `hora_fin`, `fuente` |
| `zac_trenes.geojson` | líneas | Torreón → Calera; hilera Pimienta–Fresnillo |
| `zac_retirada_guadalupe.geojson` | línea | Zacatecas–Guadalupe; intentos de las 16:00 y 16:30 |
| `zac_sitios_urbanos.geojson` | puntos | palacio_federal, escuela_normal (hospital de la Cruz Blanca), estacion, hospital_militar, teatro_calderon, plaza_de_armas, casa_loreto (comida de Villa y Ángeles) |

Cada objeto lleva `fuente` y `certeza` (alta, media o baja), para que el mapa muestre la incertidumbre.

Archivos y columnas en snake_case ASCII. Los acentos van solo en las etiquetas visibles.
