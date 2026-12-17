// Guion del scrollytelling. Cada paso controla la cámara, las capas y la fecha/hora del mapa.
// cam: c [lon, lat], z zoom, p inclinación, b rumbo. f: fecha (filtro nacional). t: hora (cerros).
// capas: rail | avances | batallas | cerros | baterias | brigadas | retirada | sitios | locales
// Fuente de hechos y horas: recursos/cronologia.md (Loyo 2015 para el 23 de junio).

(function () {
  const NAT = { c: [-102.2, 23.6], z: 4.5 };
  const CITY = { c: [-102.578, 22.780], z: 13.1, p: 45, b: -12 };
  const CITY_WIDE = { c: [-102.575, 22.790], z: 11.9, p: 30, b: 0 };

  window.STORY = {
    actos: {
      1: { titulo: 'Acto I', subtitulo: 'De Díaz a Huerta' },
      2: { titulo: 'Acto II', subtitulo: 'La toma de Zacatecas' },
      3: { titulo: 'Acto III', subtitulo: 'Lo que cambió en el país' }
    },
    pasos: [
      // ---------------- ACTO I ----------------
      {
        id: 'porfiriato', acto: 1, fecha: '1876 – 1911', titulo: 'Más de treinta años de Díaz',
        texto: 'Porfirio Díaz gobernó México desde 1876 hasta 1911, con el breve interregno de Manuel González (1880–1884). Trenes, minas y orden para unos pocos; tierra concentrada y elecciones sin opción para la mayoría.',
        mini: 'porfiriato',
        foto: { src: 'img/porfirio_diaz_1910.jpg', pie: 'Porfirio Díaz, hacia 1910.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: NAT, capas: ['rail', 'batallas'], f: '1876-12-31', etiquetas: ['n_cdmx']
      },
      {
        id: 'madero', acto: 1, fecha: '1910 – 1911', titulo: 'Madero y el fin del Porfiriato',
        texto: 'Francisco I. Madero llamó a las armas con el Plan de San Luis (noviembre de 1910). Tras la toma de Ciudad Juárez, Díaz renunció y se exilió en mayo de 1911. Madero ganó las elecciones y asumió la presidencia en noviembre.',
        mini: 'madero',
        foto: { src: 'img/madero.jpg', pie: 'Francisco I. Madero.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: NAT, capas: ['rail', 'batallas'], f: '1911-12-31', etiquetas: ['n_cdmx', 'n_ciudad_juarez']
      },
      {
        id: 'decena', acto: 1, fecha: '9 – 22 feb 1913', titulo: 'La Decena Trágica',
        texto: 'Militares sublevados combaten diez días en la Ciudad de México. Victoriano Huerta, encargado de defender al gobierno, cambia de bando y pacta con Félix Díaz en la embajada de Estados Unidos. Madero y Pino Suárez son obligados a renunciar y asesinados el 22 de febrero.',
        foto: { src: 'img/mondragon_felix_diaz_1913.jpg', pie: 'Manuel Mondragón y Félix Díaz planean el ataque al Palacio Nacional, 16 de febrero de 1913.', fuente: 'Agustín Víctor Casasola. Mediateca INAH (vía Wikimedia Commons); CC BY-SA 4.0' },
        cam: { c: [-99.14, 19.43], z: 10.5 }, capas: ['batallas'], f: '1913-02-22', etiquetas: ['n_cdmx']
      },
      {
        id: 'guadalupe', acto: 1, fecha: '26 mar 1913', titulo: 'El Plan de Guadalupe',
        texto: 'El gobernador de Coahuila, <strong>Venustiano Carranza</strong>, desconoce a Huerta y se nombra Primer Jefe del Ejército Constitucionalista. Al norte, Francisco Villa cruza la frontera y empieza a formar la <strong>División del Norte</strong>.',
        foto: { src: 'img/carranza_angeles_1913.jpg', pie: 'Fernando Escudero, Felipe Ángeles, Rafael Zubarán y Venustiano Carranza, 1913.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: { c: [-102.5, 27.2], z: 5.6 }, capas: ['rail', 'batallas'], f: '1913-03-31', etiquetas: ['n_hacienda_guadalupe', 'n_ciudad_juarez']
      },
      {
        id: 'tres_ejercitos', acto: 1, fecha: 'sep 1913 – abr 1914', titulo: 'Tres ejércitos bajan por las vías',
        texto: 'Obregón avanza por el Pacífico, Pablo González por el noreste y Villa por el ferrocarril central. Chihuahua cae en diciembre de 1913; <strong>Torreón</strong>, en abril de 1914. El tren es el arma decisiva: mueve hombres, caballos y cañones.',
        foto: { src: 'img/villa_tropas_1914.jpg', pie: 'Francisco Villa con sus tropas, 1914.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: NAT, capas: ['rail', 'avances', 'batallas'], f: '1914-04-20', etiquetas: ['n_chihuahua', 'n_torreon', 'n_monterrey']
      },
      {
        id: 'veracruz', acto: 1, fecha: '21 abr 1914', titulo: 'Veracruz ocupado',
        texto: 'Tropas de Estados Unidos desembarcan en Veracruz. Huerta pierde el principal puerto de entrada de armas. Carranza condena la invasión y acelera la ofensiva en todos los frentes.',
        cam: { c: [-98.5, 20.6], z: 5.4 }, capas: ['rail', 'avances', 'batallas'], f: '1914-04-30', etiquetas: ['n_veracruz', 'n_cdmx']
      },
      {
        id: 'saltillo', acto: 1, fecha: 'abr – may 1914', titulo: 'Villa, desviado a Saltillo',
        texto: 'Villa está más cerca que nadie de la capital. Carranza, que teme un "partido villista" fuera de su mando, lo envía al este, a Paredón y Saltillo, y encarga Zacatecas a <strong>Pánfilo Natera</strong>, jefe de la Primera División del Centro.',
        cam: { c: [-101.9, 24.8], z: 6.0 }, capas: ['rail', 'avances', 'batallas'], f: '1914-05-31', etiquetas: ['n_torreon', 'n_paredon', 'n_saltillo', 'n_zacatecas']
      },
      {
        id: 'por_que', acto: 1, fecha: 'jun 1914', titulo: '¿Por qué Zacatecas?',
        texto: '<div class="dos-col"><div class="col-dn"><h4>Para Villa</h4><p>Nudo del ferrocarril central: la única puerta del norte hacia Aguascalientes, Querétaro y la capital. Plata, prestigio y la autonomía de su División.</p></div><div class="col-ca"><h4>Para Carranza</h4><p>La plaza debía caer, pero no en manos de Villa: quien la tomara llegaría primero a la Ciudad de México.</p></div></div>',
        cam: { c: [-102.3, 22.6], z: 6.3 }, capas: ['rail', 'avances', 'batallas'], f: '1914-06-09', etiquetas: ['n_zacatecas', 'n_torreon', 'n_aguascalientes']
      },

      // ---------------- ACTO II ----------------
      {
        id: 'ciudad', acto: 2, fecha: 'jun 1914', titulo: 'Una ciudad entre cerros',
        texto: 'Zacatecas ocupa una cañada rodeada de cerros. El ejército federal fortificó las alturas con trincheras, teléfonos y artillería: una <strong>línea interior</strong> (La Bufa, El Grillo, La Estación, El Refugio) y una <strong>línea exterior</strong> de fortines. Manda la plaza el general <strong>Luis Medina Barrón</strong>, también gobernador.',
        cam: CITY, capas: ['cerros', 'locales'], t: '1914-06-01', etiquetas: ['l_centro']
      },
      {
        id: 'natera', acto: 2, fecha: '10 – 14 jun', titulo: 'El primer intento: Natera',
        texto: 'Al amanecer del 10 de junio, la Primera División del Centro y las fuerzas de Durango atacan por varios flancos, casi sin artillería. No logran tomar La Bufa ni El Grillo. El 14 llegan por Guadalupe 1 500 "colorados" de <strong>Benjamín Argumedo</strong> y los atacantes se retiran a Calera y Fresnillo.',
        foto: { src: 'img/panfilo_natera.jpg', pie: 'El general Pánfilo Natera, hacia 1915.', fuente: 'Museo de la Fotografía (vía Wikimedia Commons); dominio público' },
        cam: CITY_WIDE, capas: ['cerros', 'brigadas', 'locales'], fase: 'natera', t: '1914-06-14', etiquetas: ['l_vetagrande', 'l_guadalupe']
      },
      {
        id: 'telegrama', acto: 2, fecha: '~13 jun', titulo: 'La disputa por telégrafo', tarjeta: 'telegrama',
        texto: '<div class="tg-cabecera"><span><b>De:</b> V. Carranza · Saltillo</span><span><b>Para:</b> F. Villa · Torreón</span></div>' +
          '<p class="tg-mensaje">Envíe 5 000 hombres a las órdenes del general Natera para tomar Zacatecas.</p>' +
          '<p class="tg-nota">Síntesis de la orden, no texto literal.</p>' +
          '<p>Villa propone ir con toda la División; ante la negativa, presenta su renuncia y Carranza la acepta. Sus generales la rechazan y deciden marchar sobre Zacatecas con él al frente.</p>',
        cam: CITY_WIDE, capas: ['cerros', 'locales'], t: '1914-06-14', atenuar: true
      },
      {
        id: 'trenes', acto: 2, fecha: '15 – 20 jun', titulo: 'La División del Norte baja del norte',
        texto: 'Desde Torreón salen los trenes: Urbina el 16, Ángeles el 17 con toda la artillería. Los convoyes desembarcan en la estación de <strong>Calera</strong>; la hilera de vagones llega a extenderse de la estación Pimienta hasta Fresnillo.',
        cam: { c: [-103.05, 24.25], z: 6.6 }, capas: ['rail', 'avances', 'batallas'], f: '1914-06-23', etiquetas: ['n_torreon', 'n_zacatecas']
      },
      {
        id: 'maquina', acto: 2, fecha: 'memoria', titulo: 'La Máquina 30-30', tarjeta: 'memoria',
        texto: 'En Zacatecas se exhibe una locomotora de vapor restaurada en 2014 y asociada por tradición a la llegada de Villa. <strong>No hay prueba documental</strong> de que participara en la campaña: aquí se presenta como memoria de la ciudad, no como dato histórico.',
        cam: { c: [-102.62, 22.84], z: 10.4 }, capas: ['brigadas', 'locales'], fase: 'cerco', t: '1914-06-17', etiquetas: ['l_calera_l']
      },
      {
        id: 'cerco', acto: 2, fecha: '19 – 22 jun', titulo: 'Cerrar el cerco',
        texto: 'El 19, Ángeles combate cerca de Morelos y coloca ahí una batería. El 20 emplaza la mayor parte de su artillería en <strong>Vetagrande</strong>, apuntando a El Grillo y La Bufa. Herrera y Chao ocupan el suroeste; Natera y Durango, el oriente. El 22, Villa llega y se instala en Morelos.',
        cam: { c: [-102.585, 22.815], z: 11.2, p: 20 }, capas: ['cerros', 'brigadas', 'baterias', 'locales'], fase: 'cerco', t: '1914-06-22', etiquetas: ['l_vetagrande', 'l_morelos', 'l_guadalupe']
      },
      {
        id: 'faro', acto: 2, fecha: '22 jun, noche', titulo: 'Se apaga el faro de La Bufa', tarjeta: 'versiones',
        texto: 'En la torre del observatorio meteorológico, en la cima de La Bufa, había un faro (un reflector) instalado en 1907. De noche era la única luz que se veía desde los campamentos. El 22 de junio el fuego constitucionalista lo alcanzó. <strong>Versiones:</strong> el cronista Roberto Ramos Dávila dice que la artillería villista lo destruyó esa noche; otro relato habla de que fue robado durante la toma. El edificio del observatorio sigue en pie, con impactos de bala.',
        foto: { src: 'img/observatorio_bufa_2013.jpg', pie: 'La torre del observatorio meteorológico de La Bufa, hoy.', fuente: 'JavierDo, 2013 (vía Wikimedia Commons); CC BY-SA 3.0' },
        cam: { c: [-102.5645, 22.7790], z: 14.8, p: 50, b: 25 }, capas: ['cerros', 'sitios', 'baterias'], t: '1914-06-22', fuego: 'observatorio', explosion: true, etiquetas: ['s_observatorio']
      },
      {
        id: 'plan', acto: 2, fecha: '22 jun, noche', titulo: 'El plan de ataque',
        texto: '<table class="plan"><tr><th>Rumbo</th><th>Objetivo</th></tr><tr><td class="dn">Norte y noreste</td><td>Tierra Negra · Urbina, Ceniceros, Madero</td></tr><tr><td class="dn">Noroeste</td><td>Loreto · T. Rodríguez, R. Hernández</td></tr><tr><td class="dn">Poniente</td><td>La Sierpe · Almanza, Servín</td></tr><tr><td class="dn">Suroeste</td><td>Estación, El Padre · Ortega, Herrera, Chao</td></tr><tr><td class="ca">Sur y sureste</td><td>El Padre, El Refugio · Natera, Bañuelos, Cervantes</td></tr><tr><td class="ca">Oriente</td><td>Camino a Guadalupe · Arrieta, Triana, Carrillo</td></tr></table><p class="nota">28 cañones al norte y 10 al sur; cerca de 20 000 hombres.</p><p class="mira-reloj">Mira el reloj en la esquina superior derecha del mapa: desde aquí marca la hora de cada momento del 23 de junio.</p>',
        mirarReloj: true,
        cam: CITY_WIDE, capas: ['cerros', 'brigadas', 'baterias', 'locales'], fase: 'asalto', t: '1914-06-23T10:00', etiquetas: ['l_vetagrande', 'l_guadalupe']
      },
      {
        id: 'h1000', acto: 2, fecha: '23 jun', reloj: '10:00', titulo: 'Diez de la mañana',
        texto: 'Se levanta la neblina y truena la artillería constitucionalista por el noroeste, el noreste y el sur. Infantería y caballería suben por el norte hacia La Sierpe, Loreto y Tierra Negra.<p class="mira-reloj">El reloj avanza con cada paso; los puntos rojos son los momentos clave.</p>',
        mirarReloj: true,
        cam: CITY_WIDE, capas: ['cerros', 'brigadas', 'baterias', 'locales'], fase: 'asalto', t: '1914-06-23T10:00'
      },
      {
        id: 'h1100', acto: 2, fecha: '23 jun', reloj: '11:00', titulo: 'Caen Loreto y Tierra Negra',
        texto: 'Las brigadas Cuauhtémoc, Villa y Zaragoza toman Loreto; ahí muere el general <strong>Trinidad Rodríguez</strong>. Por el noreste, las brigadas Morelos, Robles y Ceniceros avanzan tras una cortina de artillería y los defensores de Tierra Negra se repliegan a La Bufa.',
        cam: { c: [-102.575, 22.792], z: 13.2, p: 45, b: 10 }, capas: ['cerros', 'brigadas', 'baterias'], fase: 'asalto', t: '1914-06-23T11:00'
      },
      {
        id: 'h1230', acto: 2, fecha: '23 jun', reloj: '12:30', titulo: 'La Sierpe y Cinco Señores',
        texto: 'A las 11:45 la artillería de Ángeles corona Loreto y abre fuego sobre La Sierpe. A las 12:30 los federales la abandonan gritando "¡Al Grillo!"; muere el general Emilio Gallardo. Herrera y Ortega toman Cinco Señores; al sur, Trinidad Cervantes ya domina El Padre.',
        cam: { c: [-102.592, 22.782], z: 13.4, p: 45, b: -20 }, capas: ['cerros', 'brigadas', 'baterias'], fase: 'asalto', t: '1914-06-23T12:30'
      },
      {
        id: 'h1300', acto: 2, fecha: '23 jun', reloj: '13:00', titulo: 'Una tregua para comer',
        texto: 'Cae la línea exterior. Villa y Ángeles comen en una casa en la cima de Loreto. Una granada defectuosa estalla entre sus propios artilleros; Ángeles los obliga a volver a las piezas. A las 13:30, Bañuelos toma El Refugio y los de Durango dominan entre El Refugio y La Bufa.',
        cam: CITY, capas: ['cerros', 'brigadas', 'baterias'], fase: 'asalto', t: '1914-06-23T13:30'
      },
      {
        id: 'h1500', acto: 2, fecha: '23 jun', reloj: '15:00', titulo: 'Cae la estación',
        texto: 'La fortificación de La Estación resiste el ataque combinado de la División del Centro y de Herrera y Ortega hasta las tres de la tarde. Los generales federales Víctor Monter y Jacinto Guerra son fusilados. A las 15:30 los cañones de El Grillo se quedan sin parque.',
        cam: { c: [-102.580, 22.774], z: 13.8, p: 45, b: -30 }, capas: ['cerros', 'brigadas'], fase: 'asalto', t: '1914-06-23T15:30'
      },
      {
        id: 'h1600', acto: 2, fecha: '23 jun', reloj: '16:00', titulo: 'Buscar la salida',
        texto: 'Medina Barrón baja de La Bufa al centro y ordena a Argumedo abrir paso hacia Guadalupe. A las 16:00 y a las 16:30, columnas de dragones intentan romper el cerco por el sureste: los rechazan las fuerzas de Arrieta y Contreras y la artillería.',
        cam: { c: [-102.555, 22.768], z: 12.6, p: 35, b: 20 }, capas: ['cerros', 'brigadas', 'locales'], fase: 'asalto', t: '1914-06-23T16:30', etiquetas: ['l_guadalupe']
      },
      {
        id: 'h1700', acto: 2, fecha: '23 jun', reloj: '17:00', titulo: 'Bajando sobre la ciudad',
        texto: 'La División del Norte consuma la toma de <strong>El Grillo</strong>. Desde el norte, Ángeles ve la cima "llena de infantes" que descienden sobre Zacatecas. Los vecinos se encierran; tapan puertas y ventanas con colchones.',
        cam: { c: [-102.577, 22.781], z: 14.2, p: 55, b: -10 }, capas: ['cerros', 'brigadas', 'sitios'], fase: 'asalto', t: '1914-06-23T17:00'
      },
      {
        id: 'h1800', acto: 2, fecha: '23 jun', reloj: '18:00', titulo: 'Estalla el Palacio Federal', tarjeta: 'versiones',
        texto: 'Hacia las seis explota el depósito de armas del Palacio Federal, un edificio colonial de muros de piedra. <strong>Versiones:</strong> 35 soldados de Natera, 89 federales y una familia zacatecana (López Salinas); otras fuentes hablan de cerca de 300 civiles. Quién la provocó nunca se ha aclarado.',
        cam: { c: [-102.5725, 22.7758], z: 15.3, p: 50, b: 0 }, capas: ['cerros', 'sitios'], t: '1914-06-23T18:00', explosion: true, fuego: 'palacio_federal', etiquetas: ['s_palacio_federal', 's_teatro_calderon']
      },
      {
        id: 'h1830', acto: 2, fecha: '23 jun', reloj: '18:30', titulo: 'Cae La Bufa',
        texto: 'Último bastión federal. El general Manuel M. Altamirano, jefe de los colorados en la cima, se quita la vida. A las 6:30 de la tarde La Bufa cae ante las brigadas de la División del Norte, apoyadas por la artillería de Ángeles desde Tierra Negra.',
        foto: { src: 'img/angeles_bufa_1914.jpg', pie: 'Felipe Ángeles y su estado mayor en el cerro de La Bufa, después de la toma.', fuente: 'Casasola, 1914 (vía Wikimedia Commons). Dominio público en EE. UU.; en México los derechos pueden seguir vigentes' },
        cam: { c: [-102.564, 22.779], z: 14.4, p: 55, b: 40 }, capas: ['cerros', 'baterias'], t: '1914-06-23T18:30'
      },
      {
        id: 'beatriz', acto: 2, fecha: '23 – 24 jun', titulo: 'Beatriz González Ortega', tarjeta: 'civil',
        texto: 'Maestra y directora de la Escuela Normal, fundó con otros vecinos la <strong>Cruz Blanca Neutral</strong>. Convirtió la escuela en hospital y atendió a heridos de ambos bandos, escondiendo a oficiales federales. Villa le exigió entregarlos y amenazó con fusilarla; ella se negó y Villa terminó por desistir. Murió en 1965.',
        cam: { c: [-102.5748, 22.7745], z: 15.6, p: 40, b: -20 }, capas: ['cerros', 'sitios'], t: '1914-06-23T18:30', etiquetas: ['s_escuela_normal']
      },
      {
        id: 'retirada', acto: 2, fecha: '23 jun, 18:30 – 19:30', titulo: 'El camino a Guadalupe',
        texto: 'Los federales huyen hacia Guadalupe y quedan atrapados entre las tropas que cierran el camino. La persecución dura cerca de una hora; el camino "negreaba" de hombres y caballos muertos. Solo unos 200 llegan a Aguascalientes. "Ya ganamos, mi general", le dice Ángeles a Villa.',
        aviso: 'Este paso describe violencia contra combatientes.',
        foto: { src: 'img/goitia_paisaje_zacatecano.jpg', pie: 'Francisco Goitia, <em>Paisaje zacatecano con ahorcados II</em>, hacia 1914. Goitia acompañó al estado mayor de Ángeles.', fuente: 'Google Arts & Culture (vía Wikimedia Commons); dominio público' },
        cam: { c: [-102.545, 22.760], z: 12.4, p: 30, b: 30 }, capas: ['cerros', 'retirada', 'locales'], t: '1914-06-23T19:30', etiquetas: ['l_guadalupe', 'l_centro']
      },
      {
        id: 'costo', acto: 2, fecha: 'balance', titulo: 'El costo',
        texto: 'Unos 20 000 a 23 000 atacantes contra 7 000 a 12 000 defensores. En una sola tarde desapareció la última gran división federal del norte del país.<p class="nota">Rangos según las fuentes; ver Metodología.</p>',
        mini: 'costo',
        cam: CITY_WIDE, capas: ['cerros', 'locales'], t: '1914-06-23T19:30'
      },

      // ---------------- ACTO III ----------------
      {
        id: 'carbon', acto: 3, fecha: 'fin jun – jul 1914', titulo: 'Sin carbón no hay trenes',
        texto: 'Carranza retiene el carbón de Coahuila que necesitan las locomotoras de la División del Norte. Villa queda detenido entre Zacatecas y Torreón mientras <strong>Obregón</strong> vence en Orendáin y entra a Guadalajara (8 de julio).',
        cam: { c: [-103.0, 22.6], z: 5.8 }, capas: ['rail', 'avances', 'batallas'], f: '1914-07-08', etiquetas: ['n_zacatecas', 'n_orendain', 'n_torreon']
      },
      {
        id: 'pacto', acto: 3, fecha: '4 – 8 jul 1914', titulo: 'El Pacto de Torreón',
        texto: 'Delegados de la División del Norte y de la División del Noreste firman una tregua: la División reconoce a Carranza como Primer Jefe y se proponen reformas al Plan de Guadalupe. La rivalidad queda aplazada, no resuelta.',
        cam: { c: [-103.41, 25.54], z: 7.2 }, capas: ['rail', 'avances', 'batallas'], f: '1914-07-08', etiquetas: ['n_torreon']
      },
      {
        id: 'huerta', acto: 3, fecha: '15 jul 1914', titulo: 'Huerta renuncia: 22 días después',
        texto: 'Sin la última gran división federal del norte, con Veracruz ocupado y los constitucionalistas avanzando por tres frentes, Huerta renuncia y sale al exilio. Lo sustituye Francisco S. Carbajal.',
        mini: 'dias22',
        foto: { src: 'img/huerta_1913.jpg', pie: 'Victoriano Huerta, agosto de 1913.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: { c: [-99.13, 19.43], z: 6.2 }, capas: ['rail', 'avances', 'batallas'], f: '1914-07-15', etiquetas: ['n_cdmx', 'n_zacatecas']
      },
      {
        id: 'teoloyucan', acto: 3, fecha: '13 – 20 ago 1914', titulo: 'Teoloyucan',
        texto: 'El 13 de agosto se firman los Tratados de Teoloyucan: la capital se entrega al constitucionalismo y el Ejército Federal se disuelve. Obregón entra a la Ciudad de México; Carranza llega el 20. Villa no está ahí.',
        foto: { src: 'img/obregon.jpg', pie: 'El general Álvaro Obregón.', fuente: 'Bain News Service. Library of Congress (vía Wikimedia Commons); dominio público' },
        cam: { c: [-99.3, 19.9], z: 7.4 }, capas: ['rail', 'avances', 'batallas'], f: '1914-08-20', etiquetas: ['n_teoloyucan', 'n_cdmx']
      },
      {
        id: 'ruptura', acto: 3, fecha: 'oct – nov 1914', titulo: 'Hacia la ruptura',
        texto: 'Los vencedores se reúnen en la Convención de Aguascalientes. No hay acuerdo: villistas y zapatistas por un lado, carrancistas por el otro. La guerra contra Huerta termina y comienza la guerra entre revolucionarios.',
        cam: NAT, capas: ['rail', 'avances', 'batallas'], f: '1914-11-30', etiquetas: ['n_aguascalientes', 'n_cdmx', 'n_zacatecas']
      },
      {
        id: 'hoy', acto: 3, fecha: 'hoy', titulo: 'Zacatecas hoy',
        texto: 'En la cima de La Bufa, un museo recuerda la batalla. Los cerros que fueron fortines son hoy miradores y colonias. Comparar los mismos encuadres de 1914 y de hoy es la mejor forma de leer el terreno.',
        cam: CITY, capas: ['cerros', 'sitios', 'locales'], t: '1914-06-23T19:30', etiquetas: ['l_centro']
      }
    ]
  };
})();
