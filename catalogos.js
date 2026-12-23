// Catálogos de simbología de Visor GOM.
// PROVISIONALES: formas genéricas con siglas mientras llegan los símbolos oficiales
// (GOM, Anexo IV del RD 38/2026 y los iconos corporativos del SEPA).
//
// Para cambiar un símbolo por su icono real basta con añadirle  src: 'simbolos/<catalogo>/<fichero>.png'
// (PNG o SVG cuadrado, fondo transparente, unos 128 px). Si tiene src, se usa la imagen en vez de la forma.
// Formas disponibles: circle, square, triangle, diamond, hex, shield, rect.

window.CATALOGOS = {
  // GOM · Curso de Gestión Operativa y Mando (DGPCE · ENPC, oct. 2016), apartado E «Las herramientas gráficas», págs. 27-45.
  // Colores GOM: verde = personas · rojo = incendio/explosión · azul = agua · naranja = riesgo tecnológico · violeta = mando · negro = no definido.
  // Lo previsto (Orden Gráfica) se dibuja discontinuo: botón «Previsto» de la barra de dibujo.
  // gom.f = forma; gom.c = color GOM; gom.t = texto por defecto; gom.ed = texto editable en el mapa.
  gom: {
    nombre: 'GOM', largo: 'GOM · Gestión Operativa y Mando (ENPC 2016)', provisional: false,
    categorias: [
      { nombre: 'Siniestro', simbolos: [
        { id: 'sin-inc', nombre: 'Incendio (ubicación)', gom: { f: 'estrella', c: 'rojo' } },
        { id: 'sin-exp', nombre: 'Explosión (ubicación)', gom: { f: 'estrella', c: 'rojo', t: 'EX' } },
        { id: 'sin-hum', nombre: 'Siniestro humano (ubicación)', gom: { f: 'estrella', c: 'verde' } },
        { id: 'sin-inu', nombre: 'Inundación (ubicación)', gom: { f: 'estrella', c: 'azul' } },
        { id: 'sin-tec', nombre: 'Riesgo tecnológico (ubicación)', gom: { f: 'estrella', c: 'naranja' } },
        { id: 'sup-inc', nombre: 'Incendio / explosión (superficie)', gom: { f: 'superficie', c: 'rojo' } },
        { id: 'sup-hum', nombre: 'Siniestro humano (superficie)', gom: { f: 'superficie', c: 'verde' } },
        { id: 'sup-inu', nombre: 'Inundación (superficie)', gom: { f: 'superficie', c: 'azul' } },
        { id: 'sup-tec', nombre: 'Riesgo tecnológico (superficie)', gom: { f: 'superficie', c: 'naranja' } },
        { id: 'personas', nombre: 'Personas / víctimas (nº, triaje y ubicación)', gom: { f: 'personas', c: 'verde', t: '1', ed: true } }
      ]},
      { nombre: 'Peligro', simbolos: [
        { id: 'pel-hum', nombre: 'Fuente de peligro · humano', gom: { f: 'peligro', c: 'verde' } },
        { id: 'pel-inc', nombre: 'Fuente de peligro · incendio / explosión', gom: { f: 'peligro', c: 'rojo' } },
        { id: 'pel-nbq', nombre: 'Fuente de peligro · riesgo tecnológico (NBQ)', gom: { f: 'peligro', c: 'naranja' } },
        { id: 'pel-agu', nombre: 'Fuente de peligro · agua', gom: { f: 'peligro', c: 'cian' } },
        { id: 'pel-imp', nombre: 'Fuente de peligro importante (!)', gom: { f: 'peligro', c: 'rojo', t: '!' } },
        { id: 'pel-sup', nombre: 'Fuente de peligro supuesta (?)', gom: { f: 'peligro', c: 'rojo', t: '?' } }
      ]},
      { nombre: 'Sensibles', simbolos: [
        { id: 'sen-hum', nombre: 'Punto sensible · humano', gom: { f: 'sensible', c: 'verde' } },
        { id: 'sen-inc', nombre: 'Punto sensible · incendio / explosión', gom: { f: 'sensible', c: 'rojo' } },
        { id: 'sen-nbq', nombre: 'Punto sensible · riesgo tecnológico (NBQ)', gom: { f: 'sensible', c: 'naranja' } },
        { id: 'sen-agu', nombre: 'Punto sensible · agua', gom: { f: 'sensible', c: 'cian' } },
        { id: 'sen-imp', nombre: 'Punto sensible importante (!)', gom: { f: 'sensible', c: 'verde', t: '!' } },
        { id: 'sen-sup', nombre: 'Punto sensible supuesto (?)', gom: { f: 'sensible', c: 'verde', t: '?' } }
      ]},
      { nombre: 'Recursos', simbolos: [
        { id: 'hid-inf', nombre: 'Hidrante / boca de agua · agua infinita', gom: { f: 'hid-inf', c: 'azul' } },
        { id: 'hid-lim', nombre: 'Hidrante / boca de agua · agua NO infinita', gom: { f: 'hid-lim', c: 'azul' } },
        { id: 'asp-inf', nombre: 'Punto de aspiración · agua infinita', gom: { f: 'asp-inf', c: 'azul' } },
        { id: 'asp-lim', nombre: 'Punto de aspiración · agua NO infinita', gom: { f: 'asp-lim', c: 'azul', t: '60 m³', ed: true } },
        { id: 'agua-heli', nombre: 'Punto de agua para helicópteros', gom: { f: 'agua-heli', c: 'azul' } },
        { id: 'psa', nombre: 'Puesto sanitario avanzado (estructura existente)', gom: { f: 'estructura', c: 'verde', t: 'PSA', ed: true } },
        { id: 'pav', nombre: 'Punto de agrupación de víctimas', gom: { f: 'estructura', c: 'verde', t: 'PAV', ed: true } },
        { id: 'rec-tec', nombre: 'Empresa / cisterna (recurso)', gom: { f: 'estructura', c: 'naranja', t: 'EMPRESA', ed: true } }
      ]},
      { nombre: 'Medios', simbolos: [
        { id: 'v-bup', nombre: 'Vehículo de bomberos', gom: { f: 'vehiculo', c: 'rojo', t: 'BUP', ed: true } },
        { id: 'v-nod', nombre: 'Vehículo haciendo nodriza / abastecimiento', gom: { f: 'vehiculo', c: 'azul', t: 'BUP', ed: true } },
        { id: 'v-res', nombre: 'Vehículo de rescate / evacuación', gom: { f: 'vehiculo', c: 'verde', t: 'FU', ed: true } },
        { id: 'v-uvi', nombre: 'Ambulancia / UVI móvil', gom: { f: 'vehiculo', c: 'verde', t: 'UVI-M', ed: true } },
        { id: 'v-nbq', nombre: 'Vehículo de riesgo tecnológico (NBQ)', gom: { f: 'vehiculo', c: 'naranja', t: 'NBQ', ed: true } },
        { id: 'v-mando', nombre: 'Vehículo de mando (jefe de grupo)', gom: { f: 'vehiculo', c: 'violeta', t: 'GRUPO', ed: true } },
        { id: 'v-pol', nombre: 'Policía / otros vehículos', gom: { f: 'vehiculo', c: 'negro', t: 'POLICIA', ed: true } },
        { id: 'v-grua', nombre: 'Grúa', gom: { f: 'vehiculo', c: 'negro', t: 'GRUA', ed: true } },
        { id: 'g-inc', nombre: 'Grupo (jefe + 2 a 4 vehículos)', gom: { f: 'grupo', c: 'rojo', t: 'INC URB', ed: true } },
        { id: 'g-ff', nombre: 'Grupo forestal', gom: { f: 'grupo', c: 'rojo', t: 'FF', ed: true } },
        { id: 'g-amb', nombre: 'Grupo de ambulancias', gom: { f: 'grupo', c: 'verde', t: '3-AMB', ed: true } },
        { id: 'c-ff', nombre: 'Columna (jefe + 2 a 4 grupos)', gom: { f: 'columna', c: 'rojo', t: 'FF', ed: true } },
        { id: 's-bom', nombre: 'Servicio · bomberos', gom: { f: 'servicio', c: 'rojo', t: 'BOMBEROS', ed: true } },
        { id: 's-san', nombre: 'Servicio · sanitarios', gom: { f: 'servicio', c: 'verde', t: 'SANITARIOS', ed: true } },
        { id: 's-cr', nombre: 'Servicio · Cruz Roja', gom: { f: 'servicio', c: 'verde', t: 'CRUZ ROJA', ed: true } },
        { id: 's-pol', nombre: 'Servicio · policía local', gom: { f: 'servicio', c: 'negro', t: 'POLICIA', ed: true } }
      ]},
      // Mando, acciones y vías: Manual de gestión operativa y mando (ENSOSP · APTB · ENPC, 2022), págs. 32-39. Personas: código nº + triaje + ubicación.
      { nombre: 'Mando', simbolos: [
        { id: 'm-pm', nombre: 'Puesto de mando', gom: { f: 'pmando', c: 'violeta', n: 3, t: 'PM', ed: true } },
        { id: 'm-pma', nombre: 'Puesto de Mando Avanzado (PMA)', gom: { f: 'pmando', c: 'violeta', n: 4, t: 'PMA', ed: true } },
        { id: 'm-pt', nombre: 'Punto de tránsito', gom: { f: 'transito', c: 'violeta', t: 'PT', ed: true } },
        { id: 'sf-hum', nombre: 'Sector funcional · personas', gom: { f: 'secfun', c: 'verde', t: '2', ed: true, lab: 'Nivel de mando: 1 = jefe de dotación · 2 = jefe de grupo · 3 = jefe de puesto de mando' } },
        { id: 'sf-inc', nombre: 'Sector funcional · incendio', gom: { f: 'secfun', c: 'rojo', t: '2', ed: true, lab: 'Nivel de mando: 1 = jefe de dotación · 2 = jefe de grupo · 3 = jefe de puesto de mando' } },
        { id: 'sf-tec', nombre: 'Sector funcional · riesgo tecnológico', gom: { f: 'secfun', c: 'naranja', t: '2', ed: true, lab: 'Nivel de mando: 1 = jefe de dotación · 2 = jefe de grupo · 3 = jefe de puesto de mando' } },
        { id: 'sf-agu', nombre: 'Sector funcional · agua', gom: { f: 'secfun', c: 'azul', t: '2', ed: true, lab: 'Nivel de mando: 1 = jefe de dotación · 2 = jefe de grupo · 3 = jefe de puesto de mando' } }
      ]},
      { nombre: 'Acciones', simbolos: [
        { id: 'rec-hum', nombre: 'Reconocimiento · personas', gom: { f: 'recon', c: 'verde' } },
        { id: 'rec-inc', nombre: 'Reconocimiento · incendio', gom: { f: 'recon', c: 'rojo' } },
        { id: 'rec-nbq', nombre: 'Reconocimiento · riesgo tecnológico', gom: { f: 'recon', c: 'naranja' } },
        { id: 'rec-agu', nombre: 'Reconocimiento · agua', gom: { f: 'recon', c: 'azul' } },
        { id: 'def-hum', nombre: 'Defensa perimetral · personas', gom: { f: 'defper', c: 'verde' } },
        { id: 'def-inc', nombre: 'Defensa perimetral · incendio', gom: { f: 'defper', c: 'rojo' } },
        { id: 'def-nbq', nombre: 'Defensa perimetral · riesgo tecnológico', gom: { f: 'defper', c: 'naranja' } },
        { id: 'def-agu', nombre: 'Defensa perimetral · agua', gom: { f: 'defper', c: 'azul' } },
        { id: 'nor-agu', nombre: 'Noria · agua', gom: { f: 'noria', c: 'azul' } },
        { id: 'nor-hum', nombre: 'Noria · personas / ambulancias', gom: { f: 'noria', c: 'verde' } }
      ]},
      { nombre: 'Vías', simbolos: [
        { id: 'via-acc', nombre: 'Acceso', gom: { f: 'via-acc', c: 'negro' } },
        { id: 'via-sen', nombre: 'Sentido de circulación', gom: { f: 'via-sen', c: 'negro' } },
        { id: 'via-lim', nombre: 'Circulación limitada', gom: { f: 'via-lim', c: 'negro' } },
        { id: 'via-cor', nombre: 'Circulación imposible (vía cortada)', gom: { f: 'via-cor', c: 'negro' } }
      ]},
      { nombre: 'Aéreos y logística', simbolos: [
        { id: 'a-inc', nombre: 'Medio aéreo contra incendios', gom: { f: 'aereo', c: 'rojo' } },
        { id: 'a-res', nombre: 'Medio aéreo de rescate / sanitario', gom: { f: 'aereo', c: 'verde' } },
        { id: 'a-man', nombre: 'Medio aéreo de mando', gom: { f: 'aereo', c: 'magenta' } },
        { id: 'l-psa', nombre: 'Puesto sanitario avanzado (estructura a montar)', gom: { f: 'logistica', c: 'verde', t: 'PSA', ed: true } },
        { id: 'l-era', nombre: 'Compresor de ERA (estructura a montar)', gom: { f: 'logistica', c: 'negro', t: 'ERA', ed: true } },
        { id: 'l-esp', nombre: 'Reserva de espumógeno (estructura a montar)', gom: { f: 'logistica', c: 'negro', t: 'ESPUM', ed: true } }
      ]},
      { nombre: 'Zona', simbolos: [
        { id: 'z-cons', nombre: 'Construcción', gom: { f: 'caja', c: 'negro', t: 'Casa R+2', ed: true } },
        { id: 'z-nave', nombre: 'Nave industrial', gom: { f: 'caja', c: 'negro', t: 'Nave 1500 m²', ed: true } },
        { id: 'z-veh', nombre: 'Vehículo accidentado', gom: { f: 'caja', c: 'negro', t: '2 P', ed: true } },
        { id: 'z-mmpp', nombre: 'Camión de mercancías peligrosas', gom: { f: 'caja', c: 'naranja', t: 'Código peligro: 30', ed: true } },
        { id: 'z-cota', nombre: 'Cota (elevación)', gom: { f: 'cota', c: 'negro', t: '151', ed: true } },
        { id: 'z-veg', nombre: 'Formación vegetal', gom: { f: 'vegetal', c: 'negro', t: 'V' } }
      ]}
    ]
  },

  // RD 38/2026, de 21 de enero (BOE núm. 20, 22/01/2026), Anexo IV, págs. 10458-10469.
  // Colores: verde personas · rojo incendio · azul agua · amarillo otros riesgos · morado mando · negro no definido.
  // Medios terrestres = triángulo amarillo; medios aéreos = rombo amarillo; externos = rodeados de un círculo (botón «Externo»).
  // Las líneas (perímetros, línea manual, descargas, carreras...) están en el botón «Estilo» de la barra de dibujo.
  rd38: {
    nombre: 'RD 38', largo: 'RD 38/2026 · Incendios forestales (Anexo IV)', provisional: false,
    categorias: [
      { nombre: 'Escenario', simbolos: [
        { id: 'inicio', nombre: 'Punto de inicio', rd: { f: 'inicio' } },
        { id: 'nudo', nombre: 'Nudo de barranco', rd: { f: 'nudo' } },
        { id: 'hidrante', nombre: 'Hidrante', rd: { f: 'hidrante' } },
        { id: 'toma-lim', nombre: 'Punto de toma de agua limitada', rd: { f: 'toma-lim' } },
        { id: 'toma-ilim', nombre: 'Punto de toma de agua ilimitada', rd: { f: 'toma-ilim' } },
        { id: 'toma-sin', nombre: 'Punto de toma sin agua', rd: { f: 'toma-sin' } },
        { id: 'casa', nombre: 'Construcción', rd: { f: 'casa' } },
        { id: 'confin', nombre: 'Confinamiento', rd: { f: 'confin' } }
      ]},
      { nombre: 'Mando', simbolos: [
        { id: 'pma', nombre: 'Puesto de Mando Avanzado (PMA)', rd: { f: 'pma', t: 'PMA', ed: true } },
        { id: 'crm', nombre: 'Centro de Recepción de Medios (CRM)', rd: { f: 'crm', t: 'CRM', ed: true } },
        { id: 'dte', nombre: 'Puesto móvil · Director Técnico de Extinción', rd: { f: 'movil', t: 'DE', ed: true } },
        { id: 'uapma', nombre: 'Puesto móvil · Unidad de apoyo al PMA', rd: { f: 'movil', t: 'U', ed: true } }
      ]},
      { nombre: 'Terrestres', simbolos: [
        { id: 'b1', nombre: 'Brigada helitransportada tipo 1 · BRAVO 1', rd: { f: 'mmtt', t: 'B1', ext: true } },
        { id: 'b2', nombre: 'Brigada helitransportada tipo 2 · BRAVO 2', rd: { f: 'mmtt', t: 'B2', ext: true } },
        { id: 'b3', nombre: 'Brigada helitransportada tipo 3 · BRAVO 3', rd: { f: 'mmtt', t: 'B3', ext: true } },
        { id: 'r1', nombre: 'Brigada terrestre tipo 1 · ROMEO 1', rd: { f: 'mmtt', t: 'R1', ext: true } },
        { id: 'r2', nombre: 'Brigada terrestre tipo 2 · ROMEO 2', rd: { f: 'mmtt', t: 'R2', ext: true } },
        { id: 'r3', nombre: 'Brigada terrestre tipo 3 · ROMEO 3', rd: { f: 'mmtt', t: 'R3', ext: true } },
        { id: 'c1', nombre: 'Autobomba tipo 1 · CHARLIE 1', rd: { f: 'mmtt', t: 'C1', ext: true } },
        { id: 'c2', nombre: 'Autobomba tipo 2 · CHARLIE 2', rd: { f: 'mmtt', t: 'C2', ext: true } },
        { id: 'c3', nombre: 'Autobomba tipo 3 · CHARLIE 3', rd: { f: 'mmtt', t: 'C3', ext: true } },
        { id: 'p', nombre: 'Maquinaria pesada · PAPA', rd: { f: 'mmtt', t: 'P', ext: true } }
      ]},
      { nombre: 'Aéreos', simbolos: [
        { id: 'k', nombre: 'Helicóptero bombardero tipo 1 · KILO', rd: { f: 'mmaa', t: 'K', ext: true } },
        { id: 'm', nombre: 'Helicóptero bombardero tipo 2 · MIKE', rd: { f: 'mmaa', t: 'M', ext: true } },
        { id: 'l', nombre: 'Helicóptero bombardero tipo 3 · LIMA', rd: { f: 'mmaa', t: 'L', ext: true } },
        { id: 'foca', nombre: 'Avión anfibio tipo 1 · FOCA', rd: { f: 'mmaa', t: 'FOCA', ext: true } },
        { id: 'a', nombre: 'Avión anfibio tipo 2 · ALFA', rd: { f: 'mmaa', t: 'A', ext: true } },
        { id: 't', nombre: 'Avión de carga en tierra · TANGO', rd: { f: 'mmaa', t: 'T', ext: true } },
        { id: 'aco', nombre: 'Aeronave de coordinación tipo 1 · ACO', rd: { f: 'mmaa', t: 'ACO', ext: true } },
        { id: 'h', nombre: 'Aeronave de coordinación tipo 2 · HOTEL', rd: { f: 'mmaa', t: 'H', ext: true } },
        { id: 'i', nombre: 'Aeronave pilotada por control remoto (RPAS) · INDIA', rd: { f: 'mmaa', t: 'I', ext: true } },
        { id: 'form', nombre: 'Formación de medios aéreos', rd: { f: 'formacion', ext: true } }
      ]},
      { nombre: 'Externos', simbolos: [
        { id: 'guci', nombre: 'Medio externo (no de extinción) · Guardia Civil', rd: { f: 'servicio', c: 'negro', t: 'GUCI', ed: true } },
        { id: 'san', nombre: 'Medio externo (no de extinción) · sanitarios', rd: { f: 'servicio', c: 'verde', t: 'SANITARIOS', ed: true } },
        { id: 'otro', nombre: 'Medio externo (no de extinción) · otro', rd: { f: 'servicio', c: 'negro', t: 'UME', ed: true } }
      ]}
    ]
  },

  // SEPA · iconos corporativos de OneDrive › 3_RECURSOS › 00_IDENTIDAD_CORPORATIVA › VEHICULOS › VEHICULOS SEPA PNG
  // (recortados, a 256 px y con contorno blanco para leerse sobre la ortofoto). El indicativo se pone con «Etiqueta».
  sepa: {
    nombre: 'SEPA', largo: 'SEPA · iconos corporativos', provisional: false,
    categorias: [
      { nombre: 'Pesados', simbolos: [
        { id: 'bup', nombre: 'Camión autobomba urbana', src: 'simbolos/sepa/camion-autobomba-urbana.png' },
        { id: 'bfo', nombre: 'Camión autobomba forestal', src: 'simbolos/sepa/camion-autobomba-forestal.png' },
        { id: 'bfp', nombre: 'Autobomba forestal pequeña', src: 'simbolos/sepa/autobomba-forestal-pequena.png' },
        { id: 'nod', nombre: 'Camión nodriza', src: 'simbolos/sepa/camion-nodriza.png' },
        { id: 'grua', nombre: 'Camión grúa', src: 'simbolos/sepa/camion-grua.png' },
        { id: 'dob', nombre: 'Camión doble eje', src: 'simbolos/sepa/camion-doble-eje.png' },
        { id: 'log', nombre: 'Camión de apoyo logístico', src: 'simbolos/sepa/camion-apoyo-logistico.png' },
        { id: 'pma', nombre: 'Vehículo PMA', src: 'simbolos/sepa/pma.png' }
      ]},
      { nombre: 'Ligeros y aéreos', simbolos: [
        { id: 'tt', nombre: 'Todoterreno cerrado', src: 'simbolos/sepa/todo-terreno-cerrado.png' },
        { id: 'ttl', nombre: 'Todoterreno con lona y escalera', src: 'simbolos/sepa/todo-terreno-lona-escalera.png' },
        { id: 'ttr', nombre: 'Todoterreno con remolque', src: 'simbolos/sepa/todo-terreno-con-remolque.png' },
        { id: 'furg', nombre: 'Furgoneta', src: 'simbolos/sepa/furgoneta.png' },
        { id: 'can', nombre: 'Vehículo unidad canina', src: 'simbolos/sepa/vehiculo-unidad-canina.png' },
        { id: 'hinc', nombre: 'Helicóptero de incendios', src: 'simbolos/sepa/helicoptero-incendios.png' },
        { id: 'hres', nombre: 'Helicóptero de rescate', src: 'simbolos/sepa/helicoptero-rescate.png' }
      ]},
      { nombre: 'Personal', simbolos: [
        { id: 'casco-am', nombre: 'Casco amarillo', src: 'simbolos/sepa/casco-amarillo.png', escala: 0.45 },
        { id: 'casco-az', nombre: 'Casco azul', src: 'simbolos/sepa/casco-azul.png', escala: 0.45 },
        { id: 'casco-ro', nombre: 'Casco rojo', src: 'simbolos/sepa/casco-rojo.png', escala: 0.45 }
      ]}
    ]
  }
};
