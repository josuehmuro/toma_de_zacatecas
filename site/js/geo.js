// Capas geográficas del prototipo. TODAS las coordenadas son aproximadas (certeza baja)
// y deben sustituirse por la digitalización sobre INEGI / plano de Rueda (1962).
// Coordenadas en [lon, lat] (EPSG:4326). Fuentes de los hechos: recursos/cronologia.md.

window.GEO = (function () {
  const P = {
    ciudad_juarez: [-106.42, 31.69], chihuahua: [-106.07, 28.63], jimenez: [-104.92, 27.13],
    torreon: [-103.41, 25.54], san_pedro: [-102.98, 25.76], paredon: [-100.97, 25.93],
    saltillo: [-101.00, 25.42], monterrey: [-100.31, 25.67], monclova: [-101.42, 26.90],
    piedras_negras: [-100.52, 28.70], nuevo_laredo: [-99.51, 27.48], matamoros: [-97.50, 25.87],
    victoria: [-99.14, 23.73], tampico: [-97.86, 22.25], san_luis_potosi: [-100.98, 22.15],
    fresnillo: [-102.87, 23.17], calera: [-102.66, 22.90], zacatecas: [-102.573, 22.777],
    sombrerete: [-103.64, 23.63], aguascalientes: [-102.29, 21.88], leon: [-101.68, 21.12],
    irapuato: [-101.35, 20.67], celaya: [-100.81, 20.52], queretaro: [-100.39, 20.59],
    cdmx: [-99.13, 19.43], teoloyucan: [-99.18, 19.74], veracruz: [-96.13, 19.17],
    nogales: [-110.94, 31.31], hermosillo: [-110.96, 29.07], guaymas: [-110.90, 27.92],
    culiacan: [-107.39, 24.80], mazatlan: [-106.42, 23.22], tepic: [-104.89, 21.50],
    orendain: [-103.80, 20.76], guadalajara: [-103.35, 20.67],
    hacienda_guadalupe: [-101.02, 25.80]
  };

  const line = (props, ids) => ({
    type: 'Feature', properties: props,
    geometry: { type: 'LineString', coordinates: ids.map(i => (typeof i === 'string' ? P[i] : i)) }
  });
  const point = (props, c) => ({ type: 'Feature', properties: props, geometry: { type: 'Point', coordinates: c } });
  const fc = features => ({ type: 'FeatureCollection', features });

  // ---------- Escala nacional ----------
  const rail = fc([
    line({ nombre: 'Central Mexicano' }, ['ciudad_juarez', 'chihuahua', 'jimenez', 'torreon', 'fresnillo', 'calera', 'zacatecas', 'aguascalientes', 'leon', 'irapuato', 'celaya', 'queretaro', 'cdmx']),
    line({ nombre: 'Nacional' }, ['nuevo_laredo', 'monterrey', 'saltillo', 'san_luis_potosi', 'queretaro']),
    line({ nombre: 'Internacional' }, ['piedras_negras', 'monclova', 'paredon', 'saltillo']),
    line({ nombre: 'Coahuila' }, ['torreon', 'san_pedro', 'paredon']),
    line({ nombre: 'Monterrey-Golfo' }, ['monterrey', 'victoria', 'tampico']),
    line({ nombre: 'Matamoros' }, ['matamoros', 'monterrey']),
    line({ nombre: 'SLP-Tampico' }, ['aguascalientes', 'san_luis_potosi', 'tampico']),
    line({ nombre: 'Sud-Pacifico' }, ['nogales', 'hermosillo', 'guaymas', 'culiacan', 'mazatlan', 'tepic']),
    line({ nombre: 'Guadalajara' }, ['guadalajara', 'irapuato']),
    line({ nombre: 'Mexicano' }, ['cdmx', 'veracruz'])
  ]);

  // bando: div_norte | carrancista | federal ; fecha: cuándo se completa el avance
  const avances = fc([
    line({ bando: 'div_norte', fecha: '1913-12-08', nombre: 'Villa: Juárez–Chihuahua' }, ['ciudad_juarez', 'chihuahua']),
    line({ bando: 'div_norte', fecha: '1914-04-02', nombre: 'Villa: Chihuahua–Torreón' }, ['chihuahua', 'jimenez', 'torreon']),
    line({ bando: 'div_norte', fecha: '1914-05-20', nombre: 'Villa: desvío a Saltillo' }, ['torreon', 'san_pedro', 'paredon', 'saltillo']),
    line({ bando: 'div_norte', fecha: '1914-06-23', nombre: 'Villa: Torreón–Zacatecas' }, ['torreon', 'fresnillo', 'calera', 'zacatecas']),
    line({ bando: 'carrancista', fecha: '1914-05-31', nombre: 'Obregón: Sonora–Tepic' }, ['nogales', 'hermosillo', 'guaymas', 'culiacan', 'mazatlan', 'tepic']),
    line({ bando: 'carrancista', fecha: '1914-07-08', nombre: 'Obregón: Orendáin–Guadalajara' }, ['tepic', 'orendain', 'guadalajara']),
    line({ bando: 'carrancista', fecha: '1914-08-15', nombre: 'Obregón: hacia la capital' }, ['guadalajara', 'irapuato', 'celaya', 'queretaro', 'teoloyucan', 'cdmx']),
    line({ bando: 'carrancista', fecha: '1914-04-24', nombre: 'González: Monterrey' }, ['piedras_negras', 'monclova', 'monterrey']),
    line({ bando: 'carrancista', fecha: '1914-05-13', nombre: 'González: Tampico' }, ['monterrey', 'victoria', 'tampico']),
    line({ bando: 'carrancista', fecha: '1914-06-10', nombre: 'Natera: Sombrerete–Zacatecas' }, ['sombrerete', 'zacatecas'])
  ]);

  const batallas = fc([
    point({ id: 'ciudad_juarez', nombre: 'Ciudad Juárez', fecha: '1911-05-21', tipo: 'hito' }, P.ciudad_juarez),
    point({ id: 'cdmx', nombre: 'Ciudad de México', fecha: '1876-11-01', tipo: 'hito' }, P.cdmx),
    point({ id: 'hacienda_guadalupe', nombre: 'Hacienda de Guadalupe', fecha: '1913-03-26', tipo: 'hito' }, P.hacienda_guadalupe),
    point({ id: 'chihuahua', nombre: 'Chihuahua', fecha: '1913-12-08', tipo: 'batalla' }, P.chihuahua),
    point({ id: 'torreon', nombre: 'Torreón', fecha: '1914-04-02', tipo: 'batalla' }, P.torreon),
    point({ id: 'veracruz', nombre: 'Veracruz', fecha: '1914-04-21', tipo: 'eua' }, P.veracruz),
    point({ id: 'monterrey', nombre: 'Monterrey', fecha: '1914-04-24', tipo: 'batalla' }, P.monterrey),
    point({ id: 'tampico', nombre: 'Tampico', fecha: '1914-05-13', tipo: 'batalla' }, P.tampico),
    point({ id: 'paredon', nombre: 'Paredón', fecha: '1914-05-17', tipo: 'batalla' }, P.paredon),
    point({ id: 'saltillo', nombre: 'Saltillo', fecha: '1914-05-20', tipo: 'batalla' }, P.saltillo),
    point({ id: 'zacatecas', nombre: 'Zacatecas', fecha: '1914-06-23', tipo: 'batalla' }, P.zacatecas),
    point({ id: 'orendain', nombre: 'Orendáin', fecha: '1914-07-08', tipo: 'batalla' }, P.orendain),
    point({ id: 'teoloyucan', nombre: 'Teoloyucan', fecha: '1914-08-13', tipo: 'hito' }, P.teoloyucan),
    point({ id: 'aguascalientes', nombre: 'Aguascalientes', fecha: '1914-10-10', tipo: 'hito' }, P.aguascalientes)
  ]);

  // ---------- Escala local: Zacatecas ----------
  // cae: hora de caída el 23-jun-1914 (Loyo 2015); por: quién la tomó
  const cerros = [
    { id: 'bufa', nombre: 'La Bufa', c: [-102.5640, 22.7790], r: 380, linea: 'interior', cae: '1914-06-23T18:30', por: 'div_norte', mando: 'Medina Barrón' },
    { id: 'grillo', nombre: 'El Grillo', c: [-102.5820, 22.7860], r: 330, linea: 'interior', cae: '1914-06-23T17:00', por: 'div_norte', mando: 'Olea' },
    { id: 'estacion', nombre: 'La Estación', c: [-102.5815, 22.7680], r: 200, linea: 'interior', cae: '1914-06-23T15:00', por: 'div_norte', mando: 'Jacinto Guerra' },
    { id: 'refugio', nombre: 'El Refugio', c: [-102.5680, 22.7620], r: 260, linea: 'interior', cae: '1914-06-23T13:30', por: 'centro', mando: 'Antonio Rojas' },
    { id: 'loreto', nombre: 'Loreto', c: [-102.5890, 22.7980], r: 280, linea: 'exterior', cae: '1914-06-23T11:00', por: 'div_norte' },
    { id: 'tierra_negra', nombre: 'Tierra Negra', c: [-102.5560, 22.7940], r: 280, linea: 'exterior', cae: '1914-06-23T11:00', por: 'div_norte' },
    { id: 'sierpe', nombre: 'La Sierpe', c: [-102.6000, 22.7860], r: 280, linea: 'exterior', cae: '1914-06-23T12:30', por: 'div_norte' },
    { id: 'el_padre', nombre: 'El Padre', c: [-102.5880, 22.7600], r: 260, linea: 'exterior', cae: '1914-06-23T12:00', por: 'centro' },
    { id: 'cinco_senores', nombre: 'Cinco Señores', c: [-102.6010, 22.7700], r: 220, linea: 'exterior', cae: '1914-06-23T12:30', por: 'div_norte' }
  ];

  const lugares_locales = fc([
    point({ id: 'vetagrande', nombre: 'Vetagrande' }, [-102.556, 22.830]),
    point({ id: 'morelos', nombre: 'Morelos' }, [-102.611, 22.862]),
    point({ id: 'calera_l', nombre: 'Calera' }, [-102.661, 22.903]),
    point({ id: 'guadalupe', nombre: 'Guadalupe' }, [-102.518, 22.747]),
    point({ id: 'centro', nombre: 'Centro' }, [-102.5728, 22.7765])
  ]);

  // Sitios urbanos (ubicación aproximada, por verificar)
  const sitios = fc([
    point({ id: 'palacio_federal', nombre: 'Palacio Federal (arsenal)', tipo: 'explosion' }, [-102.5722, 22.7758]),
    point({ id: 'escuela_normal', nombre: 'Escuela Normal (hospital, Cruz Blanca)', tipo: 'civil' }, [-102.5752, 22.7742]),
    point({ id: 'teatro_calderon', nombre: 'Teatro Calderón', tipo: 'civil' }, [-102.5733, 22.7753]),
    point({ id: 'observatorio', nombre: 'Observatorio de La Bufa (faro)', tipo: 'faro' }, [-102.5632, 22.7793])
  ]);

  // Baterías constitucionalistas
  const baterias = fc([
    point({ id: 'b_morelos', nombre: 'Batería de Morelos', fecha: '1914-06-19', bando: 'div_norte' }, [-102.608, 22.858]),
    point({ id: 'b_vetagrande', nombre: 'Baterías de Vetagrande', fecha: '1914-06-20', bando: 'div_norte' }, [-102.556, 22.826]),
    point({ id: 'b_suroeste', nombre: 'San Antonio / Cieneguilla', fecha: '1914-06-21', bando: 'div_norte' }, [-102.615, 22.756]),
    point({ id: 'b_loreto', nombre: 'Artillería en Loreto (11:45)', fecha: '1914-06-23T11:45', bando: 'div_norte' }, [-102.5890, 22.7980]),
    point({ id: 'b_tierra_negra', nombre: 'Artillería en Tierra Negra', fecha: '1914-06-23T13:30', bando: 'div_norte' }, [-102.5565, 22.7935])
  ]);

  // Movimientos. fase: natera | cerco | asalto ; hora: inicio del movimiento
  const brigadas = fc([
    // 10-14 de junio: Primera División del Centro y Durango
    line({ fase: 'natera', bando: 'centro', hora: '1914-06-10', nombre: 'Natera y Domínguez' }, [[-102.530, 22.805], [-102.556, 22.786]]),
    line({ fase: 'natera', bando: 'centro', hora: '1914-06-10', nombre: 'Arrieta' }, [[-102.556, 22.826], [-102.578, 22.792]]),
    line({ fase: 'natera', bando: 'centro', hora: '1914-06-10', nombre: 'Carrillo' }, [[-102.612, 22.815], [-102.592, 22.801]]),
    line({ fase: 'natera', bando: 'centro', hora: '1914-06-10', nombre: 'Triana' }, [[-102.612, 22.740], [-102.590, 22.757]]),
    line({ fase: 'natera', bando: 'federal', hora: '1914-06-13', nombre: 'Argumedo (refuerzo)' }, [[-102.518, 22.747], [-102.560, 22.768]]),
    // 19-22 de junio: cerco
    line({ fase: 'cerco', bando: 'div_norte', hora: '1914-06-17', nombre: 'Trenes a Calera' }, [[-102.661, 22.903], [-102.640, 22.880], [-102.611, 22.862]]),
    line({ fase: 'cerco', bando: 'div_norte', hora: '1914-06-19', nombre: 'Brigada Cuauhtémoc' }, [[-102.611, 22.862], [-102.600, 22.818]]),
    line({ fase: 'cerco', bando: 'div_norte', hora: '1914-06-20', nombre: 'Ángeles a Vetagrande' }, [[-102.611, 22.862], [-102.580, 22.845], [-102.558, 22.830]]),
    line({ fase: 'cerco', bando: 'div_norte', hora: '1914-06-21', nombre: 'Herrera y Chao' }, [[-102.640, 22.790], [-102.616, 22.760]]),
    line({ fase: 'cerco', bando: 'centro', hora: '1914-06-21', nombre: 'Natera y Durango' }, [[-102.500, 22.790], [-102.520, 22.760]]),
    // 23 de junio: asalto
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T10:00', nombre: 'Urbina, Ceniceros, Madero' }, [[-102.552, 22.818], [-102.556, 22.797]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T10:00', nombre: 'T. Rodríguez, R. Hernández' }, [[-102.602, 22.816], [-102.590, 22.801]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T10:00', nombre: 'Almanza y Servín' }, [[-102.622, 22.797], [-102.603, 22.788]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T10:00', nombre: 'Herrera y Ortega' }, [[-102.618, 22.764], [-102.603, 22.769]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T10:00', nombre: 'Chao' }, [[-102.612, 22.752], [-102.591, 22.759]]),
    line({ fase: 'asalto', bando: 'centro', hora: '1914-06-23T10:00', nombre: 'T. Cervantes' }, [[-102.598, 22.742], [-102.589, 22.757]]),
    line({ fase: 'asalto', bando: 'centro', hora: '1914-06-23T10:00', nombre: 'Bañuelos' }, [[-102.572, 22.742], [-102.569, 22.758]]),
    line({ fase: 'asalto', bando: 'centro', hora: '1914-06-23T10:00', nombre: 'Natera' }, [[-102.540, 22.752], [-102.553, 22.764]]),
    line({ fase: 'asalto', bando: 'centro', hora: '1914-06-23T10:00', nombre: 'Arrieta, Triana, Carrillo' }, [[-102.528, 22.778], [-102.553, 22.772]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T12:30', nombre: 'Sierpe → Grillo' }, [[-102.598, 22.787], [-102.585, 22.787]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T13:30', nombre: 'Loreto → Grillo' }, [[-102.588, 22.796], [-102.583, 22.789]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T13:30', nombre: 'Morelos, Ceniceros, Robles → Bufa' }, [[-102.557, 22.792], [-102.562, 22.782]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T13:00', nombre: 'Cinco Señores → Estación' }, [[-102.600, 22.769], [-102.584, 22.768]]),
    line({ fase: 'asalto', bando: 'federal', hora: '1914-06-23T16:00', nombre: 'Argumedo: ruptura fallida' }, [[-102.570, 22.774], [-102.540, 22.758]]),
    line({ fase: 'asalto', bando: 'div_norte', hora: '1914-06-23T17:00', nombre: 'Bajada a la ciudad' }, [[-102.581, 22.784], [-102.575, 22.778]])
  ]);

  const retirada = fc([
    line({ bando: 'federal', nombre: 'Retirada a Guadalupe' }, [[-102.572, 22.775], [-102.552, 22.764], [-102.535, 22.754], [-102.518, 22.747], [-102.505, 22.720]])
  ]);

  return { P, rail, avances, batallas, cerros, lugares_locales, sitios, baterias, brigadas, retirada };
})();
