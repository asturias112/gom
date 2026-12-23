# Visor GOM · SEPA

Webapp instalable (PWA) para dibujar planos tácticos sencillos sobre ortofoto, pensada para mandos y bomberos sin manejo de GIS. Diseñada para tablet en horizontal.

**Abrir:** https://asturias112.github.io/gom/  · En Chrome de Android: menú ⋮ → *Añadir a pantalla de inicio* para usarla como app.

## Qué hace
- Ortofoto PNOA con etiquetas (IGN), mapa topográfico IGN u OpenStreetMap. Relieve 3D.
- Hoja en blanco cuadriculada (en «Mapa base») para interiores, plantas, túneles y alzados. Funciona sin cobertura. Cada plano guarda por separado lo dibujado en el mapa y en la hoja; la hoja no tiene escala y se comparte como imagen.
- Tres catálogos de símbolos:
  - **GOM**, según el Curso de Gestión Operativa y Mando (DGPCE · ENPC, 2016), apartado E, págs. 27-45: colores por función, siniestro, peligro, sensibles, recursos, medios, aéreos, logística y zona. Mando, acciones y vías según el Manual de gestión operativa y mando (ENSOSP · APTB · ENPC, 2022), págs. 32-39: puesto de mando, PMA, punto de tránsito, sector funcional, reconocimiento, defensa perimetral, noria y estado de las vías. Personas con número, triaje y ubicación. «Previsto» (Orden Gráfica) en discontinuo, línea defensiva y descargas aéreas.
  - **RD 38/2026**, Anexo IV (BOE núm. 20, 22/01/2026, págs. 10458-10469): escenario, mando, medios terrestres y aéreos (con «Externo») y estilos de línea: perímetros, línea manual y mecanizada, ataque directo, fuego técnico, carreras, eje de propagación, zonas de oportunidad y crítica, descargas, línea eléctrica, infraestructura preventiva, vía, cresta y vaguada.
  - **SEPA**: iconos corporativos de vehículos, aeronaves y cascos.
- Modo mano / modo lápiz: símbolos, rotulador a mano alzada, líneas por segmentos con flecha, sectores con nombre y medios, texto.
- Seleccionar, mover, girar, cambiar tamaño, etiquetar y borrar. Deshacer y rehacer.
- Panel «Mando» (opcional): cuenta las víctimas a partir de los símbolos «Personas» de la vista abierta (por triaje y por ubicación), recoge la orden SMES (situación, misión, ejecución y seguridad) y el jefe y canal de cada sector. Al compartir, puede añadir esos datos en una franja bajo el plano y un informe en texto (Estoy, Veo, Preveo, Hago, Pido). Listas de misiones y tareas: Manual GOM de Bomberos de Oviedo (2021), págs. 14-15.
- Medir distancias y áreas. Coordenadas ETRS89 UTM 30N al mantener pulsado. Buscador de lugares y coordenadas.
- Compartir la vista como PNG con cartela (título, lugar, fecha y hora, situación, mando), escala, norte, leyenda y rejilla UTM opcional.
- Planos guardados en el dispositivo, «Nueva situación» (copia numerada), exportar GeoJSON (QGIS) y KML (Google Earth).

Todo se guarda solo en el dispositivo. No hay servidor ni login.

## Añadir o cambiar símbolos
Editar `catalogos.js`. A cada símbolo se le puede añadir `src: 'simbolos/<catalogo>/<fichero>.png'` (cuadrado, fondo transparente, ~128 px) y subir el fichero a esa carpeta. Si tiene `src`, se usa la imagen en vez de la forma genérica.

## Ficheros
`index.html` (interfaz) · `app.js` (lógica) · `catalogos.js` (símbolos) · `sw.js` (instalable) · `lib/` (MapLibre GL JS 4.7.1, licencia BSD-3).

## Publicar una versión
Subir a la vez el número en tres sitios: `VERSION` en `app.js`, `CACHE` en `sw.js` (`pizarra-vX`, nombre interno que no se cambia) y los `?v=` de los scripts en `index.html`. La prueba de humo comprueba que coinciden.

## Prueba de humo
`npm install --prefix tests && npx --prefix tests playwright install chromium && node tests/humo.js`

Sin salir a internet, comprueba que la app carga, coloca y guarda un símbolo, cuenta víctimas y conserva los datos de mando, abre sin conexión con los iconos SEPA y abre en pocos segundos con la red muy lenta. Se ejecuta sola en GitHub en cada PR. Lo que depende de servicios reales (IGN, Catastro, CartoCiudad, Open-Meteo, GPS) hay que comprobarlo en la tablet.
