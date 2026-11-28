# Pizarra táctica SEPA (prototipo v0.1)

Webapp instalable (PWA) para dibujar planos tácticos sencillos sobre ortofoto, pensada para mandos y bomberos sin manejo de GIS. Diseñada para tablet en horizontal.

**Abrir:** https://asturias112.github.io/gom/  · En Chrome de Android: menú ⋮ → *Añadir a pantalla de inicio* para usarla como app.

## Qué hace
- Ortofoto PNOA con etiquetas (IGN), mapa topográfico IGN u OpenStreetMap. Relieve 3D.
- Tres catálogos de símbolos (GOM, RD 38/2026, SEPA). **Ahora son provisionales**: formas genéricas con siglas.
- Modo mano / modo lápiz: símbolos, rotulador a mano alzada, líneas por segmentos con flecha, sectores con nombre y medios, texto.
- Seleccionar, mover, girar, cambiar tamaño, etiquetar y borrar. Deshacer y rehacer.
- Medir distancias y áreas. Coordenadas ETRS89 UTM 30N al mantener pulsado. Buscador de lugares y coordenadas.
- Compartir la vista como PNG con cartela (título, lugar, fecha y hora, situación, mando), escala, norte, leyenda y rejilla UTM opcional.
- Planos guardados en el dispositivo, «Nueva situación» (copia numerada), exportar GeoJSON (QGIS) y KML (Google Earth).

Todo se guarda solo en el dispositivo. No hay servidor ni login.

## Cambiar los símbolos provisionales por los oficiales
Editar `catalogos.js`. A cada símbolo se le puede añadir `src: 'simbolos/<catalogo>/<fichero>.png'` (cuadrado, fondo transparente, ~128 px) y subir el fichero a esa carpeta. Si tiene `src`, se usa la imagen en vez de la forma genérica.

## Ficheros
`index.html` (interfaz) · `app.js` (lógica) · `catalogos.js` (símbolos) · `sw.js` (instalable) · `lib/` (MapLibre GL JS 4.7.1, licencia BSD-3).
