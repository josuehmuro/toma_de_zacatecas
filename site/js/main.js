/* global d3, maplibregl, GEO, STORY */
(function () {
  const COLOR = { div_norte: '#4F7A3A', centro: '#5E4E96', carrancista: '#5E4E96', federal: '#7A2620' };
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esMovil = () => matchMedia('(max-width: 767px)').matches;
  const DIA = '1914-06-23T';

  // ---------- Pasos (HTML) ----------
  const cont = d3.select('#pasos');
  let actoPrevio = null;
  STORY.pasos.forEach((p, i) => {
    if (p.acto !== actoPrevio) {
      const a = STORY.actos[p.acto];
      cont.append('section').attr('class', 'separador')
        .html(`<p class="acto-num">${a.titulo}</p><h2>${a.subtitulo}</h2>`);
      actoPrevio = p.acto;
    }
    const sec = cont.append('section').attr('class', 'paso').attr('data-i', i).attr('id', p.id);
    const t = sec.append('div').attr('class', 'tarjeta' + (p.tarjeta ? ' ' + p.tarjeta : ''));
    t.append('p').attr('class', 'fecha').text(p.reloj ? `${p.fecha} · ${p.reloj} h` : p.fecha);
    t.append('h3').text(p.titulo);
    if (p.aviso) t.append('p').attr('class', 'aviso').text(p.aviso);
    t.append('div').attr('class', 'cuerpo').html(p.texto);
    if (p.mini) t.append('div').attr('class', 'mini').attr('data-mini', p.mini);
    // Solo se muestran fotos con archivo (p.foto.src); las pendientes no dejan marco vacío
    if (p.foto && p.foto.src) {
      const f = t.append('figure').attr('class', 'foto');
      f.append('img').attr('src', p.foto.src).attr('alt', p.foto.pie.replace(/<[^>]+>/g, '')).attr('loading', 'lazy');
      f.append('figcaption').html(`${p.foto.pie} <span class="fuente">${p.foto.fuente}</span>`);
    }
  });

  // ---------- Mini gráficas D3 ----------
  const MINIS = {
    porfiriato(el) {
      barras(el, [1870, 1916], [
        { a: 1876.9, b: 1880.9, c: COLOR.federal, t: 'Díaz' },
        { a: 1880.9, b: 1884.9, c: '#b9a27a', t: 'González' },
        { a: 1884.9, b: 1911.4, c: COLOR.federal, t: 'Díaz' }
      ], 'Más de 30 años en el poder');
    },
    madero(el) {
      barras(el, [1900, 1916], [
        { a: 1900, b: 1911.4, c: COLOR.federal, t: 'Díaz' },
        { a: 1911.85, b: 1913.13, c: COLOR.dn, t: 'Madero' },
        { a: 1913.13, b: 1914.54, c: '#3B2A1A', t: 'Huerta' }
      ], '');
    },
    dias22(el) {
      const w = el.clientWidth || 300, h = 92, m = { l: 8, r: 12 };
      const x = d3.scaleTime().domain([new Date(1914, 5, 18), new Date(1914, 7, 22)]).range([m.l, w - m.r]);
      const svg = d3.select(el).html('').append('svg').attr('viewBox', `0 0 ${w} ${h}`);
      svg.append('g').attr('class', 'eje').attr('transform', 'translate(0,70)')
        .call(d3.axisBottom(x).ticks(4).tickFormat(d3.timeFormat('%d/%m')));
      const ev = [
        { d: new Date(1914, 5, 23), t: 'Zacatecas', c: COLOR.dn },
        { d: new Date(1914, 6, 8), t: 'Pacto de Torreón', c: '#7A5A33' },
        { d: new Date(1914, 6, 15), t: 'Renuncia de Huerta', c: COLOR.federal },
        { d: new Date(1914, 7, 13), t: 'Teoloyucan', c: COLOR.ca }
      ];
      const br = svg.append('rect').attr('x', x(ev[0].d)).attr('y', 48).attr('height', 10)
        .attr('width', 0).attr('fill', COLOR.ocre || '#B8862F').attr('opacity', .6);
      br.transition().duration(reducido ? 0 : 1200).attr('width', x(ev[2].d) - x(ev[0].d));
      svg.append('text').attr('x', (x(ev[0].d) + x(ev[2].d)) / 2).attr('y', 44).attr('text-anchor', 'middle')
        .style('font-weight', 600).text('22 días');
      const g = svg.selectAll('g.ev').data(ev).join('g').attr('class', 'ev')
        .attr('transform', d => `translate(${x(d.d)},64)`);
      g.append('circle').attr('r', 4.5).attr('fill', d => d.c);
      g.append('text').attr('y', (d, i) => (i % 2 ? -30 : -46)).attr('text-anchor', 'middle').text(d => d.t)
        .attr('opacity', 0).transition().delay((d, i) => (reducido ? 0 : 300 * i)).attr('opacity', 1);
    },
    costo(el) {
      const datos = [
        { t: 'Federales muertos', a: 6000, b: 7000, c: COLOR.federal },
        { t: 'Constitucionalistas muertos', a: 700, b: 1000, c: COLOR.dn },
        { t: 'Explosión del Palacio Federal', a: 124, b: 300, c: '#B8862F' }
      ];
      const w = el.clientWidth || 300, fila = 34, h = datos.length * fila + 26;
      const x = d3.scaleLinear().domain([0, 7500]).range([0, w - 10]);
      const svg = d3.select(el).html('').append('svg').attr('viewBox', `0 0 ${w} ${h}`);
      const g = svg.selectAll('g').data(datos).join('g').attr('transform', (d, i) => `translate(0,${i * fila + 14})`);
      g.append('text').attr('y', -2).text(d => `${d.t}: ${d3.format(',')(d.a).replace(',', ' ')} – ${d3.format(',')(d.b).replace(',', ' ')}`);
      g.append('rect').attr('y', 3).attr('height', 9).attr('fill', d => d.c).attr('opacity', .35)
        .attr('width', 0).transition().duration(reducido ? 0 : 900).attr('width', d => x(d.b));
      g.append('rect').attr('y', 3).attr('height', 9).attr('fill', d => d.c)
        .attr('width', 0).transition().duration(reducido ? 0 : 900).attr('width', d => Math.max(2, x(d.a)));
      svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${h - 10})`)
        .call(d3.axisBottom(x).ticks(4).tickSize(3).tickFormat(d => d3.format(',')(d).replace(',', ' ')));
    }
  };

  function barras(el, dom, datos, rotulo) {
    const w = el.clientWidth || 300, h = rotulo ? 100 : 78;
    const x = d3.scaleLinear().domain(dom).range([4, w - 8]);
    const svg = d3.select(el).html('').append('svg').attr('viewBox', `0 0 ${w} ${h}`);
    svg.append('g').attr('class', 'eje').attr('transform', 'translate(0,54)')
      .call(d3.axisBottom(x).ticks(5).tickFormat(d3.format('d')));
    const g = svg.selectAll('g.b').data(datos).join('g').attr('class', 'b');
    g.append('rect').attr('x', d => x(d.a)).attr('y', 30).attr('height', 18).attr('fill', d => d.c)
      .attr('width', 0).transition().delay((d, i) => (reducido ? 0 : i * 350)).duration(reducido ? 0 : 700)
      .attr('width', d => x(d.b) - x(d.a));
    g.append('text').attr('x', d => (x(d.a) + x(d.b)) / 2).attr('y', (d, i) => (i % 2 ? 10 : 25)).attr('text-anchor', 'middle').text(d => d.t);
    if (rotulo) svg.append('text').attr('x', w - 8).attr('y', 96).attr('text-anchor', 'end').style('font-style', 'italic').text(rotulo);
  }

  // ---------- Reloj D3 ----------
  const reloj = (function () {
    const S = 150, R = 66, c = S / 2;
    const svg = d3.select('#reloj').append('svg').attr('viewBox', `0 0 ${S} ${S + 34}`);
    svg.append('circle').attr('cx', c).attr('cy', c).attr('r', R + 6).attr('fill', '#7A5A33');
    svg.append('circle').attr('cx', c).attr('cy', c).attr('r', R + 3).attr('fill', '#F7EEDA');
    svg.append('circle').attr('cx', c).attr('cy', c).attr('r', R - 14).attr('fill', 'none').attr('stroke', '#7A5A33').attr('stroke-width', .5);
    const rom = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    rom.forEach((r, i) => {
      const a = (i * 30 - 90) * Math.PI / 180;
      svg.append('text').attr('x', c + Math.cos(a) * (R - 6)).attr('y', c + Math.sin(a) * (R - 6) + 3.5)
        .attr('text-anchor', 'middle').attr('font-size', 9).text(r)
        .attr('transform', `rotate(${i * 30},${c + Math.cos(a) * (R - 6)},${c + Math.sin(a) * (R - 6)})`);
    });
    d3.range(60).forEach(i => {
      const a = (i * 6 - 90) * Math.PI / 180, r1 = R + 2, r2 = i % 5 ? R : R - 2.5;
      svg.append('line').attr('x1', c + Math.cos(a) * r1).attr('y1', c + Math.sin(a) * r1)
        .attr('x2', c + Math.cos(a) * r2).attr('y2', c + Math.sin(a) * r2).attr('stroke', '#3B2A1A').attr('stroke-width', .6);
    });
    // momentos clave del 23 de junio
    const momentos = ['10:00', '11:00', '12:30', '13:00', '13:30', '15:00', '15:30', '16:00', '17:00', '18:00', '18:30']
      .map(s => ({ s, m: toMin(s) }));
    const marcas = svg.selectAll('circle.mom').data(momentos).join('circle').attr('class', 'mom')
      .attr('r', 2.6).attr('stroke', '#7A2620').attr('stroke-width', 1)
      .attr('cx', d => c + Math.cos(ang(d.m)) * (R - 22)).attr('cy', d => c + Math.sin(ang(d.m)) * (R - 22));
    const hora = svg.append('line').attr('x1', c).attr('y1', c + 6).attr('x2', c).attr('y2', c - 30)
      .attr('stroke', '#3B2A1A').attr('stroke-width', 3.2).attr('stroke-linecap', 'round');
    const minuto = svg.append('line').attr('x1', c).attr('y1', c + 8).attr('x2', c).attr('y2', c - 48)
      .attr('stroke', '#3B2A1A').attr('stroke-width', 1.6).attr('stroke-linecap', 'round');
    svg.append('circle').attr('cx', c).attr('cy', c).attr('r', 3).attr('fill', '#7A2620');
    const dig = svg.append('text').attr('class', 'digital').attr('x', c).attr('y', S + 8).attr('text-anchor', 'middle').attr('font-size', 13);
    svg.append('text').attr('x', c).attr('y', S + 26).attr('text-anchor', 'middle').attr('font-size', 10.5).text('23 de junio de 1914');

    let actual = toMin('10:00');
    function toMin(s) { const [h, m] = s.split(':').map(Number); return h * 60 + m; }
    function ang(min) { return ((min / 60) % 12 * 30 - 90) * Math.PI / 180; }
    function pinta(min) {
      hora.attr('transform', `rotate(${(min / 60) * 30},${c},${c})`);
      minuto.attr('transform', `rotate(${min * 6},${c},${c})`);
      const hh = Math.floor(min / 60), mm = Math.round(min % 60);
      dig.text(`${hh}:${String(mm).padStart(2, '0')} h`);
      marcas.attr('fill', d => (d.m <= min ? '#7A2620' : '#F7EEDA'));
    }
    pinta(actual);
    return {
      ir(s) {
        const dest = toMin(s);
        if (dest === actual) return;
        const i = d3.interpolateNumber(actual, dest);
        d3.select('#reloj').transition('reloj').duration(reducido ? 0 : 1400).ease(d3.easeCubicInOut)
          .tween('t', () => t => pinta(i(t)));
        actual = dest;
      }
    };
  })();

  // ---------- Fuego: icono del mapa y marcador animado ----------
  const FLAMA_EXT = 'M16 1C18 8 27 12 27 21a11 11 0 0 1-22 0c0-6 4-9 5-13 2 4 3 6 5 7 1-4 1-9 1-14z';
  const FLAMA_INT = 'M16 13c2 4 6 6 6 10a6 6 0 0 1-12 0c0-3 3-5 6-10z';
  const FLAMA_SVG = `<svg viewBox="0 0 32 34" aria-hidden="true"><path d="${FLAMA_EXT}" fill="#B23A1A" stroke="#3B2A1A" stroke-width="1.2"/><path d="${FLAMA_INT}" fill="#F2B233"/></svg>`;
  const RIFLE = 'M3 15h18l1.2-1.2h6.6l.8 3.4-5.8 1.6-2.4-2.3H3z';
  const RIFLES_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#F2E6C9" fill-opacity=".92" stroke="#7A2620" stroke-width="1.6"/><g fill="#3B2A1A"><path transform="rotate(40 16 16)" d="${RIFLE}"/><path transform="rotate(-40 16 16) translate(32 0) scale(-1 1)" d="${RIFLE}"/></g></svg>`;

  // ---------- Mapa ----------
  const map = new maplibregl.Map({
    container: 'mapa',
    style: {
      version: 8,
      glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
      sources: {
        // Teselas vectoriales de OpenFreeMap (datos OSM): sin llave ni Referer, así que funcionan
        // también al abrir index.html directamente. El estilo sepia se dibuja aquí.
        base: {
          type: 'vector', url: 'https://tiles.openfreemap.org/planet',
          attribution: '<a href="https://openfreemap.org">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        },
        dem: {
          type: 'raster-dem', encoding: 'terrarium', tileSize: 256, maxzoom: 15,
          tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
          attribution: 'Relieve: Mapzen Terrarium (AWS Open Data)'
        },
        // Generado por scripts/colonias_inegi.py (data/colonias_zac_gpe.js)
        colonias: {
          type: 'geojson', data: window.COLONIAS || { type: 'FeatureCollection', features: [] },
          attribution: 'Colonias: INEGI, DCAH 2026'
        }
      },
      layers: [
        { id: 'papel', type: 'background', paint: { 'background-color': '#EADBB4' } },
        { id: 'agua', type: 'fill', source: 'base', 'source-layer': 'water', paint: { 'fill-color': '#C4C3A3' } },
        { id: 'rios', type: 'line', source: 'base', 'source-layer': 'waterway', minzoom: 8, paint: { 'line-color': '#AEB096', 'line-width': 1 } },
        // Forma de las ciudades (mancha urbana actual)
        {
          id: 'urbano', type: 'fill', source: 'base', 'source-layer': 'landuse', minzoom: 5,
          filter: ['in', ['get', 'class'], ['literal', ['residential', 'suburb', 'neighbourhood', 'commercial', 'industrial', 'retail']]],
          paint: {
            'fill-color': ['interpolate', ['linear'], ['zoom'], 5, '#B8975F', 11, '#DDC797'],
            'fill-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0.75, 11, 0.6]
          }
        },
        {
          id: 'urbano-borde', type: 'line', source: 'base', 'source-layer': 'landuse', minzoom: 10,
          filter: ['in', ['get', 'class'], ['literal', ['residential', 'suburb', 'neighbourhood']]],
          paint: { 'line-color': '#A88A5C', 'line-width': 0.6, 'line-opacity': 0.6, 'line-dasharray': [2, 2] }
        },
        {
          id: 'relieve', type: 'hillshade', source: 'dem',
          paint: { 'hillshade-shadow-color': '#5A4224', 'hillshade-highlight-color': '#FFF6DC', 'hillshade-accent-color': '#8A6A3C', 'hillshade-exaggeration': 0.5 }
        },
        { id: 'edificios', type: 'fill', source: 'base', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': '#C9AE7A', 'fill-opacity': 0.55 } },
        {
          id: 'calles', type: 'line', source: 'base', 'source-layer': 'transportation', minzoom: 7,
          filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'service']]],
          paint: {
            'line-color': '#A88A5C',
            'line-opacity': ['interpolate', ['linear'], ['zoom'], 7, 0.35, 13, 0.7],
            'line-width': ['interpolate', ['linear'], ['zoom'], 7, ['match', ['get', 'class'], ['motorway', 'trunk', 'primary'], 0.8, 0.2], 15, ['match', ['get', 'class'], ['motorway', 'trunk', 'primary'], 4, ['minor', 'tertiary', 'secondary'], 2.2, 1]]
          }
        },
        {
          id: 'limites', type: 'line', source: 'base', 'source-layer': 'boundary',
          filter: ['all', ['<=', ['get', 'admin_level'], 4], ['!=', ['get', 'maritime'], 1]],
          paint: { 'line-color': '#8A6A3C', 'line-dasharray': [4, 2], 'line-width': ['match', ['get', 'admin_level'], 2, 1.4, 0.7], 'line-opacity': 0.6 }
        },
        // Colonias actuales de Zacatecas y Guadalupe (INEGI, DCAH 2026); no son los barrios de 1914
        {
          id: 'colonias-borde', type: 'line', source: 'colonias', minzoom: 11.5,
          paint: { 'line-color': '#8A6A3C', 'line-width': ['interpolate', ['linear'], ['zoom'], 11.5, 0.3, 16, 1], 'line-opacity': 0.55 }
        },
        {
          id: 'colonias', type: 'symbol', source: 'colonias', minzoom: 13,
          filter: ['!=', ['get', 'nom_asen'], 'Ninguno'],
          layout: {
            'text-field': ['get', 'nom_asen'],
            'text-font': ['Noto Sans Italic'],
            'text-size': ['interpolate', ['linear'], ['zoom'], 13, 9, 16, 12],
            'text-transform': 'uppercase', 'text-letter-spacing': 0.08,
            'text-max-width': 7, 'text-padding': 6
          },
          paint: { 'text-color': '#8A6A3C', 'text-opacity': 0.8, 'text-halo-color': '#F2E6C9', 'text-halo-width': 1.4 }
        }
      ]
    },
    center: [-102.2, 23.6], zoom: 4.3,
    attributionControl: { compact: true },
    interactive: true
  });
  window.mapa = map; // para depurar desde la consola
  // en teléfono la leyenda empieza cerrada (se abre tocando «Bandos»)
  if (esMovil()) document.getElementById('leyenda').removeAttribute('open');
  map.scrollZoom.disable();
  map.doubleClickZoom.disable();
  if (esMovil()) { map.dragPan.disable(); map.touchZoomRotate.disable(); }

  function circulo(c, rM, n = 48) {
    const lat = c[1] * Math.PI / 180;
    const dLat = rM / 111320, dLon = rM / (111320 * Math.cos(lat));
    const ring = d3.range(n + 1).map(i => {
      const a = 2 * Math.PI * i / n;
      return [c[0] + Math.cos(a) * dLon, c[1] + Math.sin(a) * dLat];
    });
    return { type: 'Polygon', coordinates: [ring] };
  }
  function cerrosGeo(t) {
    return {
      type: 'FeatureCollection',
      features: GEO.cerros.map(k => ({
        type: 'Feature', geometry: circulo(k.c, k.r),
        properties: { id: k.id, linea: k.linea, estado: (t && t >= k.cae) ? k.por : 'federal' }
      }))
    };
  }

  let listo = false, pendiente = null;
  const marcadores = {}, fuegos = {}, rifles = { nac: [], cerros: {} };

  map.on('load', () => {
    map.addSource('rail', { type: 'geojson', data: GEO.rail });
    map.addSource('batallas', { type: 'geojson', data: GEO.batallas });
    map.addSource('cerros', { type: 'geojson', data: cerrosGeo(null) });
    map.addSource('baterias', { type: 'geojson', data: GEO.baterias });
    map.addSource('sitios', { type: 'geojson', data: GEO.sitios });

    const colorEstado = ['match', ['get', 'estado'], 'div_norte', COLOR.div_norte, 'centro', COLOR.centro, COLOR.federal];
    map.addLayer({ id: 'rail', type: 'line', source: 'rail', paint: { 'line-color': '#7A5A33', 'line-width': 1.6, 'line-dasharray': [3, 1.5], 'line-opacity': 0.8 } });
    map.addLayer({ id: 'cerros', type: 'fill', source: 'cerros', paint: { 'fill-color': colorEstado, 'fill-opacity': 0.45, 'fill-color-transition': { duration: 900 } } });
    map.addLayer({
      id: 'cerros-borde', type: 'line', source: 'cerros',
      paint: { 'line-color': colorEstado, 'line-width': ['match', ['get', 'linea'], 'interior', 2.6, 1.3] }
    });
    map.addLayer({
      id: 'batallas', type: 'circle', source: 'batallas', filter: ['!=', ['get', 'tipo'], 'batalla'],
      paint: {
        'circle-radius': 4,
        'circle-color': ['match', ['get', 'tipo'], 'eua', '#5F6F7A', '#3B2A1A'],
        'circle-stroke-color': '#3B2A1A', 'circle-stroke-width': 1
      }
    });

    map.addLayer({ id: 'baterias', type: 'circle', source: 'baterias', paint: { 'circle-radius': 5, 'circle-color': '#F2E6C9', 'circle-stroke-color': COLOR.div_norte, 'circle-stroke-width': 2.5 } });
    const conFuego = ['in', ['get', 'tipo'], ['literal', ['explosion', 'faro']]];
    map.addLayer({
      id: 'sitios', type: 'circle', source: 'sitios', filter: ['!', conFuego],
      paint: { 'circle-radius': 5, 'circle-color': '#5F6F7A', 'circle-stroke-color': '#3B2A1A', 'circle-stroke-width': 1 }
    });


    // Etiquetas HTML (sin glifos externos)
    const etiqueta = (id, nombre, c, clase, offset = [esMovil() ? 12 : 17, 0]) => {
      // MapLibre fija la opacidad del elemento del marcador; la visibilidad va en un hijo
      const el = document.createElement('div');
      el.className = 'marca-etq'; // por encima de fuegos y rifles
      const span = document.createElement('span');
      span.className = 'etq ' + clase; span.textContent = nombre;
      el.appendChild(span);
      marcadores[id] = new maplibregl.Marker({ element: el, anchor: 'left', offset }).setLngLat(c).addTo(map);
      marcadores[id].etq = span;
    };
    // SVG de trazos D3 antes que las etiquetas, para que éstas queden encima
    crearTrazos();
    GEO.batallas.features.forEach(f => etiqueta('n_' + f.properties.id, f.properties.nombre, f.geometry.coordinates, 'nac'));
    GEO.cerros.forEach(k => etiqueta('c_' + k.id, k.nombre, k.c, 'cerro'));
    GEO.lugares_locales.features.forEach(f => etiqueta('l_' + f.properties.id, f.properties.nombre, f.geometry.coordinates, 'loc'));
    GEO.sitios.features.forEach(f => etiqueta('s_' + f.properties.id, f.properties.nombre, f.geometry.coordinates, 'sitio'));
    GEO.baterias.features.forEach(f => etiqueta('b_' + f.properties.id, f.properties.nombre, f.geometry.coordinates, 'loc', [8, 16]));
    // Iconos HTML: se agregan después del SVG de trazos, así quedan por encima de las flechas
    const icono = (svg, clase, c, anchor) => {
      const el = document.createElement('div');
      const span = document.createElement('span');
      span.className = 'icono ' + clase; span.innerHTML = svg;
      el.appendChild(span);
      new maplibregl.Marker({ element: el, anchor }).setLngLat(c).addTo(map);
      return span;
    };
    GEO.sitios.features.filter(f => ['explosion', 'faro'].includes(f.properties.tipo))
      .forEach(f => { fuegos[f.properties.id] = icono(FLAMA_SVG, 'fuego', f.geometry.coordinates, 'bottom'); });
    GEO.batallas.features.filter(f => f.properties.tipo === 'batalla')
      .forEach(f => { rifles.nac.push({ fecha: f.properties.fecha, el: icono(RIFLES_SVG, 'rifles', f.geometry.coordinates, 'center') }); });
    GEO.cerros.forEach(k => { rifles.cerros[k.id] = icono(RIFLES_SVG, 'rifles', k.c, 'center'); });

    // en teléfono los créditos del mapa empiezan plegados (botón ⓘ) para no robar espacio
    if (esMovil()) document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
    listo = true;
    aplicar(pendiente !== null ? pendiente : 0, true);
  });

  // ---------- Trazos animados (D3 sobre el mapa) ----------
  let gTrazos, svgTrazos;
  function crearTrazos() {
    svgTrazos = d3.select(map.getCanvasContainer()).append('svg').attr('class', 'trazos');
    const defs = svgTrazos.append('defs');
    Object.entries(COLOR).forEach(([k, col]) => {
      defs.append('marker').attr('id', 'fl-' + k).attr('viewBox', '0 0 10 10').attr('refX', 6).attr('refY', 5)
        .attr('markerWidth', 4.5).attr('markerHeight', 4.5).attr('orient', 'auto-start-reverse')
        .append('path').attr('d', 'M0,0 L10,5 L0,10 z').attr('fill', col);
    });
    gTrazos = svgTrazos.append('g');
    map.on('move', redibujar);
    map.on('resize', redibujar);
  }
  const proj = c => { const p = map.project(c); return [p.x, p.y]; };
  function parcial(pts, frac) {
    if (frac >= 1) return pts;
    const seg = d3.pairs(pts).map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]));
    let resto = d3.sum(seg) * frac; const out = [pts[0]];
    for (let i = 0; i < seg.length; i++) {
      if (resto >= seg[i]) { out.push(pts[i + 1]); resto -= seg[i]; continue; }
      const k = seg[i] ? resto / seg[i] : 0;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
      break;
    }
    return out;
  }
  const linea = d3.line();
  const dTrazo = d => linea(parcial(d.geometry.coordinates.map(proj), d.progreso));
  function redibujar() { if (gTrazos) gTrazos.selectAll('path.mov').attr('d', dTrazo); }

  function dibujarTrazos(features, ancho) {
    const sel = gTrazos.selectAll('path.mov').data(features, d => d.properties.nombre);
    sel.exit().transition().duration(reducido ? 0 : 400).attr('opacity', 0).remove();
    const nuevos = sel.enter().append('path')
      .attr('class', d => 'mov ' + d.properties.bando)
      .attr('marker-end', d => `url(#fl-${d.properties.bando})`)
      .each(d => { d.progreso = reducido ? 1 : 0; });
    nuevos.append('title').text(d => d.properties.nombre);
    nuevos.merge(sel).attr('stroke-width', ancho).attr('opacity', 1).attr('d', dTrazo);
    nuevos.transition().delay((d, i) => (reducido ? 0 : 500 + i * 120)).duration(reducido ? 0 : 1300).ease(d3.easeCubicOut)
      .tween('progreso', function (d) {
        const el = d3.select(this);
        return t => { d.progreso = t; el.attr('d', dTrazo(d)); };
      });
  }

  // Un cerro está en combate si cae en las dos horas siguientes a la hora del paso
  const minutos = s => { const [h, m] = s.slice(11, 16).split(':').map(Number); return h * 60 + m; };
  function enCombate(k, p) {
    if (!(p.capas || []).includes('cerros')) return false;
    if (p.fase === 'natera') return ['bufa', 'grillo'].includes(k.id);
    if (!p.t || !p.t.startsWith(DIA)) return false;
    const falta = minutos(k.cae) - minutos(p.t);
    return falta >= 0 && falta <= 120;
  }

  // ---------- Etiquetas sin encimarse ----------
  // Coloca cada nombre visible a la derecha, izquierda, arriba o abajo de su punto, el primer lugar
  // libre de otros nombres, puntos, íconos, reloj y leyenda. Las del paso (p.etiquetas) van primero;
  // si una de las demás no cabe en ningún lado, se oculta.
  let prioridad = [], rafDespeje = 0;
  function programarDespeje() {
    if (!rafDespeje) rafDespeje = requestAnimationFrame(() => { rafDespeje = 0; despejar(); });
  }
  function despejar() {
    const cont = document.getElementById('mapa').getBoundingClientRect();
    const caja = r => ({ l: r.left, r: r.right, t: r.top, b: r.bottom });
    const choca = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const ocupado = [], nombres = [];
    // reloj y leyenda nunca se tapan; íconos y puntos solo los puede tapar una etiqueta prioritaria
    document.querySelectorAll('#reloj.visible, #leyenda').forEach(e => {
      const r = e.getBoundingClientRect(); if (r.width) { ocupado.push(caja(r)); nombres.push(caja(r)); }
    });
    document.querySelectorAll('.icono.visible').forEach(e => {
      const r = e.getBoundingClientRect(); if (r.width) ocupado.push(caja(r));
    });
    const lista = Object.entries(marcadores).filter(([, m]) => m.etq.classList.contains('visible'));
    lista.sort(([a], [b]) => (prioridad.includes(b) ? 1 : 0) - (prioridad.includes(a) ? 1 : 0));
    const datos = lista.map(([id, m]) => {
      m.etq.style.transform = '';
      const r = m.getElement().getBoundingClientRect(), off = m.getOffset().x;
      const x0 = r.left - off, y0 = r.top + r.height / 2;
      ocupado.push({ l: x0 - 5, r: x0 + 5, t: y0 - 5, b: y0 + 5 }); // el punto mismo
      return { id, m, r, off };
    });
    datos.forEach(({ id, m, r, off }) => {
      const w = r.width, h = r.height, sep = h / 2 + 7;
      const opciones = [[0, 0], [-(w + 2 * off), 0], [-(off + w / 2), -sep], [-(off + w / 2), sep],
        [0, -h * 0.75], [0, h * 0.75], [-(w + 2 * off), -h * 0.75], [-(w + 2 * off), h * 0.75]];
      const fija = prioridad.includes(id);
      const buscar = obst => {
        for (const [dx, dy] of opciones) {
          const c = { l: r.left + dx, r: r.right + dx, t: r.top + dy, b: r.bottom + dy };
          const dentro = c.l >= cont.left + 2 && c.r <= cont.right - 2 && c.t >= cont.top + 2 && c.b <= cont.bottom - 2;
          if (dentro && !obst.some(o => choca(c, o))) return [dx, dy, c];
        }
        return null;
      };
      // una etiqueta prioritaria puede quedar sobre un ícono, pero nunca sobre otro nombre
      let elegida = buscar(ocupado) || (fija ? buscar(nombres) : null);
      m.etq.classList.toggle('choca', !elegida);
      if (elegida) {
        m.etq.style.transform = elegida[0] || elegida[1] ? `translate(${elegida[0]}px, ${elegida[1]}px)` : '';
        ocupado.push(elegida[2]); nombres.push(elegida[2]);
      }
    });
  }
  map.on('moveend', programarDespeje);
  map.on('resize', programarDespeje);

  // ---------- Aplicar un paso ----------
  let actual = -1;
  function aplicar(i, forzar) {
    if (!listo) { pendiente = i; return; }
    if (i === actual && !forzar) return;
    actual = i;
    const p = STORY.pasos[i];
    const capas = new Set(p.capas || []);

    const cam = p.cam;
    // en teléfono el mapa queda arriba y el texto debajo: nada lo tapa, solo es más chico
    const destino = { center: cam.c, zoom: cam.z - (esMovil() ? 1.4 : 0), pitch: esMovil() ? Math.min(cam.p || 0, 30) : (cam.p || 0), bearing: cam.b || 0,
      padding: { top: 0, bottom: 0, left: 0, right: 0 } };
    // en teléfono, alejar lo necesario para que los lugares nombrados del paso queden dentro del mapa
    const nombrados = (p.etiquetas || []).filter(id => marcadores[id]).map(id => marcadores[id].getLngLat());
    if (esMovil() && nombrados.length && !cam.p) {
      const b = new maplibregl.LngLatBounds(cam.c, cam.c);
      nombrados.forEach(ll => { b.extend(ll); b.extend([2 * cam.c[0] - ll.lng, 2 * cam.c[1] - ll.lat]); });
      const ajuste = map.cameraForBounds(b, { padding: { top: 30, bottom: 30, left: 90, right: 90 } });
      if (ajuste && ajuste.zoom < destino.zoom) destino.zoom = ajuste.zoom;
    }
    if (reducido) map.jumpTo(destino); else map.flyTo(Object.assign(destino, { duration: 2200, essential: true }));

    const vis = (id, on) => map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none');
    vis('rail', capas.has('rail'));
    vis('batallas', capas.has('batallas'));
    vis('cerros', capas.has('cerros')); vis('cerros-borde', capas.has('cerros'));
    vis('baterias', capas.has('baterias'));
    vis('sitios', capas.has('sitios'));

    if (p.f) {
      map.setFilter('batallas', ['all', ['!=', ['get', 'tipo'], 'batalla'], ['<=', ['get', 'fecha'], p.f]]);
    }
    if (p.t) {
      map.getSource('cerros').setData(cerrosGeo(p.t));
      map.setFilter('baterias', ['<=', ['get', 'fecha'], p.t]);
    }

    // trazos D3
    let feats = [], ancho = 3.2;
    if (capas.has('avances') && p.f) feats = feats.concat(GEO.avances.features.filter(f => f.properties.fecha <= p.f));
    if (capas.has('brigadas') && p.fase) {
      feats = feats.concat(GEO.brigadas.features.filter(f => f.properties.fase === p.fase && (!p.t || f.properties.hora <= p.t)));
      ancho = 3.6;
    }
    if (capas.has('retirada')) feats = feats.concat(GEO.retirada.features);
    dibujarTrazos(feats, ancho);

    // etiquetas
    const visibles = new Set(p.etiquetas || []);
    if (capas.has('cerros')) GEO.cerros.forEach(k => visibles.add('c_' + k.id));
    if (capas.has('baterias')) GEO.baterias.features.filter(f => !p.t || f.properties.fecha <= p.t).forEach(f => visibles.add('b_' + f.properties.id));
    if (capas.has('locales')) ['l_vetagrande', 'l_guadalupe'].forEach(id => { if (p.etiquetas && p.etiquetas.includes(id)) visibles.add(id); });
    Object.entries(marcadores).forEach(([id, m]) => m.etq.classList.toggle('visible', visibles.has(id)));
    prioridad = [...(p.etiquetas || []), ...GEO.cerros.filter(k => enCombate(k, p)).map(k => 'c_' + k.id)];
    programarDespeje();

    // reloj
    const enDia = p.t && p.t.startsWith(DIA);
    d3.select('#reloj').classed('visible', !!enDia);
    if (enDia) reloj.ir(p.t.slice(11, 16));
    d3.select('#reloj').classed('resaltado', !!p.mirarReloj);
    // fuego: fijo donde hubo explosión o incendio; animado en el paso que lo cuenta
    Object.entries(fuegos).forEach(([id, el]) => {
      el.classList.toggle('visible', capas.has('sitios') || p.fuego === id);
      el.classList.toggle('arde', p.fuego === id);
    });
    // rifles: batallas nacionales hasta la fecha del paso; cerros mientras se combate por ellos
    rifles.nac.forEach(r => r.el.classList.toggle('visible', capas.has('batallas') && (!p.f || r.fecha <= p.f)));
    GEO.cerros.forEach(k => rifles.cerros[k.id].classList.toggle('visible', enCombate(k, p)));

    d3.select('.mapa-wrap').classed('atenuado', !!p.atenuar);
    if (p.explosion) {
      const d = document.getElementById('destello');
      d.classList.remove('activo'); void d.offsetWidth; d.classList.add('activo');
    }
    document.getElementById('mapa').setAttribute('aria-label', `Mapa: ${p.titulo} (${p.fecha})`);
  }

  // ---------- Scroll ----------
  // Banda de activación: centro de la pantalla en escritorio; centro del área de texto (bajo el mapa) en teléfono
  function margenActivacion() {
    if (!esMovil()) return '-45% 0px -45% 0px';
    const f = document.querySelector('.mapa-wrap').getBoundingClientRect().height / window.innerHeight;
    const resto = 1 - f;
    return `-${Math.round((f + resto * 0.4) * 100)}% 0px -${Math.round(resto * 0.4 * 100)}% 0px`;
  }
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const i = +e.target.dataset.i;
      d3.selectAll('.paso').classed('activo', false);
      e.target.classList.add('activo');
      const mini = e.target.querySelector('.mini');
      if (mini && MINIS[mini.dataset.mini]) MINIS[mini.dataset.mini](mini);
      aplicar(i);
    });
  }, { rootMargin: margenActivacion() });
  document.querySelectorAll('.paso').forEach(s => obs.observe(s));

  // Pintar las mini gráficas al cargar (por si el lector no llega con scroll)
  document.querySelectorAll('.mini').forEach(el => MINIS[el.dataset.mini] && MINIS[el.dataset.mini](el));
})();
