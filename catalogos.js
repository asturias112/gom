// Catálogos de simbología de la Pizarra táctica.
// PROVISIONALES: formas genéricas con siglas mientras llegan los símbolos oficiales
// (GOM, Anexo IV del RD 38/2026 y los iconos corporativos del SEPA).
//
// Para cambiar un símbolo por su icono real basta con añadirle  src: 'simbolos/<catalogo>/<fichero>.png'
// (PNG o SVG cuadrado, fondo transparente, unos 128 px). Si tiene src, se usa la imagen en vez de la forma.
// Formas disponibles: circle, square, triangle, diamond, hex, shield, rect.

window.CATALOGOS = {
  gom: {
    nombre: 'GOM', largo: 'GOM', provisional: true,
    categorias: [
      { nombre: 'Medios', simbolos: [
        { id: 'bup', nombre: 'Autobomba', code: 'BUP', shape: 'square', color: '#d32f2f' },
        { id: 'bn', nombre: 'Nodriza', code: 'BN', shape: 'square', color: '#b71c1c' },
        { id: 'ae', nombre: 'Autoescala / brazo', code: 'AE', shape: 'square', color: '#e65100' },
        { id: 'fs', nombre: 'Furgón de salvamento', code: 'FS', shape: 'square', color: '#ef6c00' },
        { id: 'vm', nombre: 'Vehículo de mando', code: 'VM', shape: 'shield', color: '#1565c0' },
        { id: 'amb', nombre: 'Ambulancia', code: 'AMB', shape: 'square', color: '#2e7d32' },
        { id: 'pol', nombre: 'Policía / Guardia Civil', code: 'POL', shape: 'square', color: '#283593' },
        { id: 'mq', nombre: 'Maquinaria / grúa', code: 'MQ', shape: 'square', color: '#6d4c41' }
      ]},
      { nombre: 'Puntos', simbolos: [
        { id: 'pma', nombre: 'PMA', code: 'PMA', shape: 'shield', color: '#1565c0' },
        { id: 'pe', nombre: 'Punto de encuentro', code: 'PE', shape: 'circle', color: '#2e7d32' },
        { id: 'crm', nombre: 'Recepción de medios', code: 'CRM', shape: 'hex', color: '#455a64' },
        { id: 'hid', nombre: 'Hidrante', code: 'H', shape: 'circle', color: '#0277bd' },
        { id: 'pa', nombre: 'Punto de agua', code: 'PA', shape: 'circle', color: '#4fc3f7' },
        { id: 'hs', nombre: 'Helisuperficie', code: 'HS', shape: 'hex', color: '#6a1b9a' },
        { id: 'nh', nombre: 'Nido de heridos', code: 'NH', shape: 'square', color: '#ffffff' },
        { id: 'acc', nombre: 'Acceso', code: 'AC', shape: 'triangle', color: '#f9a825' }
      ]},
      { nombre: 'Riesgos', simbolos: [
        { id: 'fue', nombre: 'Fuego', code: 'F', shape: 'triangle', color: '#e8380d' },
        { id: 'hum', nombre: 'Humo', code: 'HU', shape: 'triangle', color: '#616161' },
        { id: 'mmpp', nombre: 'Mercancías peligrosas', code: 'MP', shape: 'diamond', color: '#ff6f00' },
        { id: 'exp', nombre: 'Riesgo de explosión', code: 'EX', shape: 'diamond', color: '#b71c1c' },
        { id: 'gas', nombre: 'Gas', code: 'GAS', shape: 'diamond', color: '#fbc02d' },
        { id: 'ele', nombre: 'Riesgo eléctrico', code: 'EL', shape: 'diamond', color: '#ffeb3b' },
        { id: 'col', nombre: 'Colapso estructural', code: 'CO', shape: 'triangle', color: '#795548' },
        { id: 'vic', nombre: 'Víctima', code: 'V', shape: 'circle', color: '#ad1457' }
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
