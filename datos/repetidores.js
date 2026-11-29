// Repetidores de radio del SEPA y sus canales.
// Fuente: «Infraestructura de red de radiocomunicaciones del SEPA» (2-7-2026), apdos. 2 y 2.1 — mismos datos que la SEPA Guía (asturias112/guia).
// Decisión de Adrián (29/11/2026): la ubicación de los repetidores y sus canales pueden ser públicos.
// n, nombre, concejo, lat, lon, cecop (x0), semidúplex (x1), simplex (x5), color del grupo (mismo color = mismos canales)
window.REPETIDORES = [
  [1, 'P. Manteca', 'Belmonte', 43.235842, -6.305450, 10, 11, 15, '#C8102E'],
  [2, 'Turbina', 'Llanes', 43.354214, -4.770228, 20, 21, 25, '#1565C0'],
  [3, 'Sueve', 'Colunga', 43.431872, -5.242072, 30, 31, 35, '#2E7D32'],
  [4, 'Panchón', 'Allande', 43.255814, -6.665928, 40, 41, 45, '#E65100'],
  [4, 'Linares', 'Proaza', 43.272786, -6.026872, 40, 41, 45, '#E65100'],
  [5, 'Fario', 'Siero', 43.429425, -5.597603, 50, 51, 55, '#6A1B9A'],
  [6, 'Taranes', 'Ponga', 43.212794, -5.250622, 60, 61, 65, '#00838F'],
  [7, 'Estoupo', 'Valdés', 43.459953, -6.558375, 70, 71, 75, '#AD1457'],
  [7, 'Campusas', 'Mieres', 43.195222, -5.835783, 70, 71, 75, '#AD1457'],
  [8, 'Bobia', 'Vegadeo', 43.378456, -6.946494, 80, 81, 85, '#283593'],
  [8, 'Peña Mea', 'Laviana', 43.175242, -5.561219, 80, 81, 85, '#283593'],
  [9, 'Peña Cuervo', 'Cangas del Narcea', 43.091433, -6.567186, 90, 91, 95, '#5D4037'],
  [11, 'Gorfoli', 'Avilés', 43.491628, -5.941744, 110, 111, 115, '#00695C'],
  [12, 'Abedul', 'Cudillero', 43.535936, -6.198372, 120, 121, 125, '#827717']
];
