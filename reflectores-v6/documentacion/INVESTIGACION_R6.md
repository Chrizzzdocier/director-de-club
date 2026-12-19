# Cancha de Tinta — Bajo los Reflectores R6
## Diagnóstico y criterios
Comparación visual a partir de las dos capturas proporcionadas por Christopher y los hallazgos de la auditoría anterior de juego en directo. No se importan gráficos, diseños propietarios ni código de KAISER.
- Estadio: la referencia logra separación por graderíos, color del club, contraste y una perspectiva legible. R5.1 tenía una cuadrícula muy dominante, tribunas uniformes y discos con aros blancos excesivos. R6 conserva el estadio original, sube el contraste entre césped y graderío, cambia la distribución tonal de la hierba y sustituye los discos por fichas de volumen cromático con dorsal y sombra.
- Identidad de los equipos: colores de equipación, porteros, tribunas, marcador y resultado deben distinguir a ambos clubes. La reacción de la grada debe corresponder a quien marca.
- Ritmo: simulación con minuto y boletines; alternancia exclusivamente al cerrar una secuencia, nunca durante la conducción. La animación no debe revelar el desenlace.
- Remates: evitar el recorrido hasta el área pequeña para rematar al cuerpo del arquero. Favorecer tiros anteriores cuando existe una ventana, sin obligar a todos a rematar desde el mismo punto. La ocasión clara se define por rango, ángulo, rivales y portero, antes de resolver el tiro.
- Variedad: clasificar eventos efectivos y variar técnica, lado, origen y desenlace. El objetivo de 20 familias y 120 variantes inequívocas queda como meta, no como resultado validado.
- Fluidez: reducir dibujo de DOM y evitar grandes saltos tras un frame tardío; no reducir duraciones a ×1. El Canvas de jugadores y balón se dibuja sobre el estadio estático. Sprites almacenados, posiciones interpoladas, objetivos de interacción SVG conservados y actualizados a intervalos. Guardado automático pospuesto durante la animación.
- Gol: destello cálido y onda del balón únicamente tras el evento oficial 'goal', junto a reunión de compañeros y reacción del sector correspondiente. Los disparos normales mantienen estela neutral, sin indicador anticipado de acierto. No se redibuja el resultado antes de que acabe la animación de gol.
- Descanso, pausas, sustituciones en cola y acta deben conservarse. Nuevo espacio local de guardado; los guardados anteriores pueden importarse sin activar retroactivamente las nuevas reglas de balance.

## Pruebas ejecutadas
Ver prueba-r6.json, generada por pruebas/r6.cjs: diez partidos por versión, mismas semillas y clubes iniciales, resolución directa del motor, no partidas jugadas a través de la interfaz. La selección de presentación marcó todos los eventos de gol como destacados, no demuestra reproducción visual.
- Remates a menos de 10 m: 25 → 1; remates clasificados como mano a mano por la presentación: 58 → 25; goles en esas ocasiones 12/58 → 8/25. Distancia media: 20.02 → 23.93 m.
- Goles totales: 26 → 41. La muestra es pequeña y la tasa de 4.1 por encuentro requiere revisión con una temporada más larga; no afirmar equilibrio definitivo.
- Etiquetas observadas: 7 → 14. Se comprueba también una secuencia sintética de pase, cinco conducciones, remate y gol sin reaparición del bloque de simulación.
- Prueba de tres sustituciones en cola, límite, cancelación y restauración CT05 aprobada.
- No se ha medido aún la cadencia de cuadros en Safari físico ni demostrado 60 FPS. El cambio de arquitectura reduce escrituras dinámicas, pero no equivale a una medición de rendimiento. No declarar fluidez resuelta.
- Verificación adicional en navegador Chrome de la página desplegada: apertura de portada y sede de Santos, acceso al partido, transición de simulación a remate y gol de Lucas di Yorio al 8′ (1–0), con balón iluminado dentro de portería y luces del sector local. No se jugaron cinco partidos completos en navegador en esta revisión. 
