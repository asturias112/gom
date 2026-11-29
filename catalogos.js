// Catálogos de simbología de la Pizarra táctica.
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
        { id: 'sup-tec', nombre: 'Riesgo tecnológico (superficie)', gom: { f: 'superficie', c: 'naranja' } }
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

  rd38: {
    nombre: 'RD 38', largo: 'RD 38/2026 · Incendios forestales', provisional: true,
    categorias: [
      { nombre: 'Incendio', simbolos: [
        { id: 'pi', nombre: 'Punto de inicio', code: 'PI', shape: 'circle', color: '#b71c1c' },
        { id: 'fs', nombre: 'Foco secundario', code: 'FS', shape: 'triangle', color: '#e8380d' },
        { id: 'pc', nombre: 'Punto crítico', code: 'PC', shape: 'diamond', color: '#ff6f00' },
        { id: 'zs', nombre: 'Zona de seguridad', code: 'ZS', shape: 'circle', color: '#2e7d32' },
        { id: 'pob', nombre: 'Población amenazada', code: 'PB', shape: 'square', color: '#6a1b9a' }
      ]},
      { nombre: 'Terrestres', simbolos: [
        { id: 'af', nombre: 'Autobomba forestal', code: 'AF', shape: 'square', color: '#d32f2f' },
        { id: 'no', nombre: 'Nodriza', code: 'NO', shape: 'square', color: '#b71c1c' },
        { id: 'brif', nombre: 'BRIF', code: 'BRIF', shape: 'rect', color: '#ef6c00' },
        { id: 'cu', nombre: 'Cuadrilla', code: 'CU', shape: 'rect', color: '#f57c00' },
        { id: 'mq', nombre: 'Maquinaria pesada', code: 'MQ', shape: 'square', color: '#6d4c41' },
        { id: 'vm', nombre: 'Vehículo de mando', code: 'VM', shape: 'shield', color: '#1565c0' }
      ]},
      { nombre: 'Aéreos', simbolos: [
        { id: 'hb', nombre: 'Helicóptero bombardero', code: 'HB', shape: 'hex', color: '#c62828' },
        { id: 'ht', nombre: 'Helicóptero de transporte', code: 'HT', shape: 'hex', color: '#1565c0' },
        { id: 'aa', nombre: 'Avión anfibio', code: 'AA', shape: 'hex', color: '#00838f' },
        { id: 'act', nombre: 'Avión de carga en tierra', code: 'ACT', shape: 'hex', color: '#00695c' },
        { id: 'aco', nombre: 'Coordinación aérea', code: 'ACO', shape: 'hex', color: '#37474f' },
        { id: 'dr', nombre: 'Dron', code: 'DR', shape: 'hex', color: '#5d4037' }
      ]},
      { nombre: 'Infraestructura', simbolos: [
        { id: 'pma', nombre: 'PMA', code: 'PMA', shape: 'shield', color: '#1565c0' },
        { id: 'hp', nombre: 'Helipuerto', code: 'HP', shape: 'circle', color: '#6a1b9a' },
        { id: 'pa', nombre: 'Punto de agua', code: 'PA', shape: 'circle', color: '#0277bd' },
        { id: 'pe', nombre: 'Punto de encuentro', code: 'PE', shape: 'circle', color: '#2e7d32' },
        { id: 'bm', nombre: 'Base de medios', code: 'BM', shape: 'hex', color: '#455a64' },
        { id: 'cr', nombre: 'Corte de carretera', code: 'CR', shape: 'diamond', color: '#c62828' }
      ]}
    ]
  },

  sepa: {
    nombre: 'SEPA', largo: 'SEPA · iconos propios', provisional: true,
    categorias: [
      { nombre: 'Vehículos', simbolos: [
        { id: 'vm', nombre: 'Vehículo de mando', code: 'VM', shape: 'shield', color: '#2f4a68' },
        { id: 'ab', nombre: 'Autobomba', code: 'AB', shape: 'square', color: '#2f4a68' },
        { id: 'no', nombre: 'Nodriza', code: 'NO', shape: 'square', color: '#2f4a68' },
        { id: 'ae', nombre: 'Autoescala', code: 'AE', shape: 'square', color: '#2f4a68' },
        { id: 're', nombre: 'Vehículo de rescate', code: 'RE', shape: 'square', color: '#2f4a68' },
        { id: 'fo', nombre: 'Vehículo forestal', code: 'FO', shape: 'square', color: '#2f4a68' },
        { id: 'pk', nombre: 'Pick-up', code: 'PK', shape: 'square', color: '#2f4a68' }
      ]},
      { nombre: 'Aéreos y otros', simbolos: [
        { id: 'hl', nombre: 'Helicóptero', code: 'HL', shape: 'hex', color: '#2f4a68' },
        { id: 'dr', nombre: 'Dron', code: 'DR', shape: 'hex', color: '#2f4a68' },
        { id: 'pq', nombre: 'Parque de bomberos', code: 'PQ', shape: 'shield', color: '#d7262b' },
        { id: 'pma', nombre: 'PMA', code: 'PMA', shape: 'shield', color: '#2f4a68' },
        { id: 'pe', nombre: 'Punto de encuentro', code: 'PE', shape: 'circle', color: '#2f4a68' }
      ]}
    ]
  }
};
