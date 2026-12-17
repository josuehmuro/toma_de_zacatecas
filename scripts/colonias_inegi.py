"""Extrae colonias de Zacatecas (056) y Guadalupe (017) de la DCAH 2026 de INEGI y las escribe en GeoJSON WGS84.

Uso: python -I scripts/colonias_inegi.py <32_zacatecas.zip> <salida.geojson|.js>
Solo biblioteca estándar: lee SHP/DBF y desproyecta la Cónica Conforme de Lambert de INEGI (ITRF2008/GRS80 ≈ WGS84).
"""
import json
import math
import struct
import sys
import zipfile
from pathlib import Path

MUNICIPIOS = {"056", "017"}

# Parámetros CCL de INEGI (ficha del producto)
A, F = 6378137.0, 1 / 298.257222101
E = math.sqrt(2 * F - F * F)
LON0, LAT0, SP1, SP2 = map(math.radians, (-102.0, 12.0, 17.5, 29.5))
FE, FN = 2500000.0, 0.0


def _m(phi):
    return math.cos(phi) / math.sqrt(1 - (E * math.sin(phi)) ** 2)


def _t(phi):
    s = E * math.sin(phi)
    return math.tan(math.pi / 4 - phi / 2) / ((1 - s) / (1 + s)) ** (E / 2)


N = (math.log(_m(SP1)) - math.log(_m(SP2))) / (math.log(_t(SP1)) - math.log(_t(SP2)))
FF = _m(SP1) / (N * _t(SP1) ** N)
R0 = A * FF * _t(LAT0) ** N


def a_geograficas(x, y):
    dx, dy = x - FE, R0 - (y - FN)
    r = math.copysign(math.hypot(dx, dy), N)
    t = (r / (A * FF)) ** (1 / N)
    theta = math.atan2(dx, dy)
    phi = math.pi / 2 - 2 * math.atan(t)
    for _ in range(10):
        s = E * math.sin(phi)
        phi = math.pi / 2 - 2 * math.atan(t * ((1 - s) / (1 + s)) ** (E / 2))
    return round(math.degrees(theta / N + LON0), 5), round(math.degrees(phi), 5)


def leer_dbf(ruta, codificacion):
    datos = ruta.read_bytes()
    n, cab, reg = struct.unpack("<IHH", datos[4:12])
    campos, p = [], 32
    while datos[p] != 0x0D:
        nombre = datos[p:p + 11].split(b"\0")[0].decode("ascii").lower()
        campos.append((nombre, datos[p + 16]))
        p += 32
    filas = []
    for i in range(n):
        r = datos[cab + i * reg: cab + (i + 1) * reg]
        q, fila = 1, {}
        for nombre, largo in campos:
            fila[nombre] = r[q:q + largo].decode(codificacion, "replace").strip()
            q += largo
        filas.append(fila)
    return filas


def leer_shp(ruta):
    datos = ruta.read_bytes()
    p, geoms = 100, []
    while p < len(datos):
        largo = struct.unpack(">I", datos[p + 4:p + 8])[0] * 2
        c = datos[p + 8:p + 8 + largo]
        p += 8 + largo
        if struct.unpack("<i", c[:4])[0] not in (5, 15, 25):
            geoms.append(None)
            continue
        npartes, npuntos = struct.unpack("<ii", c[36:44])
        partes = list(struct.unpack(f"<{npartes}i", c[44:44 + 4 * npartes])) + [npuntos]
        base = 44 + 4 * npartes
        pts = [struct.unpack("<2d", c[base + 16 * k: base + 16 * k + 16]) for k in range(npuntos)]
        anillos = []
        for a, b in zip(partes, partes[1:]):
            anillo = []
            for x, y in pts[a:b]:
                q = a_geograficas(x, y)
                if not anillo or anillo[-1] != q:
                    anillo.append(q)
            if len(anillo) >= 4:
                anillos.append(anillo)
        geoms.append(anillos)
    return geoms


def area_firmada(anillo):
    return sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(anillo, anillo[1:])) / 2


def a_multipoligono(anillos):
    # En SHP los exteriores van en sentido horario (área negativa); los huecos, antihorario
    poligonos = []
    for anillo in anillos:
        if area_firmada(anillo) < 0 or not poligonos:
            poligonos.append([anillo[::-1]])
        else:
            poligonos[-1].append(anillo[::-1])
    return {"type": "MultiPolygon", "coordinates": poligonos}


def main(zip_path: Path, salida: Path) -> None:
    carpeta = zip_path.with_suffix("")
    with zipfile.ZipFile(zip_path) as z:
        z.extractall(carpeta)
    for interno in list(carpeta.rglob("*.zip")):
        with zipfile.ZipFile(interno) as z:
            z.extractall(interno.with_suffix(""))
    shps = sorted(carpeta.rglob("*.shp"))
    print("Shapefiles:", [s.name for s in shps])
    candidatos = [s for s in shps if s.stem.lower().endswith("as")]
    if not candidatos:
        sys.exit("No se encontró la capa de asentamientos (*as.shp)")
    shp = candidatos[0]
    prj = shp.with_suffix(".prj")
    print("PRJ:", prj.read_text(errors="replace")[:300] if prj.exists() else "sin .prj")
    cpg = shp.with_suffix(".cpg")
    codificacion = cpg.read_text().strip() if cpg.exists() else "latin-1"
    filas = leer_dbf(shp.with_suffix(".dbf"), codificacion)
    print("Capa:", shp.name, "| registros:", len(filas), "| codificación:", codificacion)
    print("Columnas:", list(filas[0].keys()))

    def municipio(f):
        if "cve_mun" in f:
            return f["cve_mun"].zfill(3)
        return f.get("cvegeo", "")[2:5]

    indices = [i for i, f in enumerate(filas) if municipio(f) in MUNICIPIOS]
    geoms = leer_shp(shp)
    features = []
    for i in indices:
        if not geoms[i]:
            continue
        props = {k: v for k, v in filas[i].items() if k.startswith(("nom", "tipo", "cve_mun", "cve_loc", "cvegeo"))}
        features.append({"type": "Feature", "properties": props, "geometry": a_multipoligono(geoms[i])})

    salida.parent.mkdir(parents=True, exist_ok=True)
    texto = json.dumps({"type": "FeatureCollection", "features": features}, ensure_ascii=False, separators=(",", ":"))
    # .js para que funcione también abriendo index.html con doble clic (file:// bloquea fetch)
    if salida.suffix == ".js":
        texto = "window.COLONIAS = " + texto + ";\n"
    salida.write_text(texto, encoding="utf-8")
    print("Escrito:", salida, "|", len(features), "polígonos |", round(salida.stat().st_size / 1024), "KB")
    for f in features[:10]:
        print(f["properties"], f["geometry"]["coordinates"][0][0][0])


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
