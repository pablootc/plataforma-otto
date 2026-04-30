export type OrientationArea = "matematicas" | "tecnologia" | "general" | "plataforma";

export interface OrientationQuestion {
  id: string;
  area: OrientationArea;
  topic: string;
  label: string;
  answer: string;
}

export const ORIENTATION_AREA_LABELS: Record<OrientationArea, string> = {
  matematicas: "Matemática",
  tecnologia: "Tecnología",
  general: "General / STEAM",
  plataforma: "Plataforma y clase",
};

/** Catálogo orientativo para planificación con OTTO (Mi Primer Robot / Innova UTEM). */
export const ORIENTATION_QUESTIONS: OrientationQuestion[] = [
  // —— Matemática ——
  {
    id: "mat-01",
    area: "matematicas",
    topic: "Números y modelación",
    label: "¿Cómo relacionar pasos del robot con operaciones y estimación en sexto año?",
    answer:
      "Cada bloque “avanzar” puede representar una unidad fija; pida estimar el total de pasos para una meta y luego verificar ejecutando.\n" +
      "Conecte con suma repetida o multiplicación cuando el mismo bloque se repite.\n" +
      "Registre en el pizarrón solo números agregados del equipo, sin datos personales de estudiantes.",
  },
  {
    id: "mat-02",
    area: "matematicas",
    topic: "Números y modelación",
    label: "¿Actividad de predicción y verificación con movimientos del robot?",
    answer:
      "Defina una meta (“llegar a la línea verde”) y pida predecir cuántos avances hará falta. Ejecuten y comparen predicción con resultado.\n" +
      "Si el número real difiere, analicen causas: ¿pasos desiguales, deslizamiento, error de programa?\n" +
      "Fomente argumentación numérica escrita breve antes de la segunda iteración.",
  },
  {
    id: "mat-03",
    area: "matematicas",
    topic: "Patrones y álgebra",
    label: "¿Cómo enseñar patrones AB o AAB usando secuencias de bloques?",
    answer:
      "Modele con bloques: avanzar-girar-avanzar-girar. Pida que copien el patrón y luego que lo continúen dos veces más.\n" +
      "Introduzca la unidad repetida: “dos avances y un giro” como bloque mental antes de usar bucles en el software.\n" +
      "Puede vincularlo con patrones y regularidades según su planificación oficial de sexto año.",
  },
  {
    id: "mat-04",
    area: "matematicas",
    topic: "Medición",
    label: "¿Cómo usar el sensor ultrasónico para estimar y medir distancias?",
    answer:
      "Antes de programar, pida estimaciones en pasos o centímetros. Luego programen acercamiento hasta que el sensor detecte un obstáculo.\n" +
      "Comparen estimación vs resultado; discutan fuentes de error (superficie, ángulo).\n" +
      "Registren varias mediciones y calculen un valor representativo (media o mediana) en tabla grupal.",
  },
  {
    id: "mat-05",
    area: "matematicas",
    topic: "Medición",
    label: "¿Comparar longitudes con trayectorias de OTTO?",
    answer:
      "Trace dos recorridos en el suelo con cinta. Equipos programan cada uno y comparan “qué camino es más largo” por número de instrucciones o tiempo constante de paso.\n" +
      "Refuerce vocabulario: mayor, menor, igual.\n" +
      "Evite competencias que estigmaticen; celebre estrategias distintas.",
  },
  {
    id: "mat-06",
    area: "matematicas",
    topic: "Geometría",
    label: "¿Introducir giros y ángulos con el robot?",
    answer:
      "Comience con “cuarto de vuelta” y giro de ciento ochenta grados en lenguaje cotidiano. Relacione con figuras en el piso (cuadrado, rectángulo).\n" +
      "En sexto año puede nombrar ángulos rectos, agudos y obtusos y vincularlos a los giros del robot.\n" +
      "Use plantillas de giro impresas para que traduzcan ángulo a bloque.",
  },
  {
    id: "mat-07",
    area: "matematicas",
    topic: "Geometría",
    label: "¿Trabajar simetría con movimientos especulares?",
    answer:
      "Defina un eje en el suelo. Un equipo programa un lado; otro debe “espejar” la trayectoria.\n" +
      "Discutan qué cambió (izquierda/derecha) y formalicen con coordenadas o esquemas si corresponde.\n" +
      "Conecte con arte o diseño del cuerpo de OTTO para motivar.",
  },
  {
    id: "mat-08",
    area: "matematicas",
    topic: "Fracciones y proporcionalidad",
    label: "¿Cómo representar fracciones con partes de un recorrido?",
    answer:
      "Divida el trayecto en 4 marcas claras. Programe moverse solo hasta la segunda marca: visualice 2/4 del recorrido.\n" +
      "Compare entre equipos la misma fracción con distintas longitudes totales para discutir fracción como parte del todo.\n" +
      "Use vocabulario preciso: numerador, denominador, fracciones equivalentes cuando amplíen el recorrido.",
  },
  {
    id: "mat-09",
    area: "matematicas",
    topic: "Operaciones y problemas",
    label: "¿Problemas aditivos en dos pasos con programación?",
    answer:
      "Plantee: “OTTO debe juntar dos cargas en el punto B”. Primera etapa: X pasos; segunda: Y pasos; pregunta por el total.\n" +
      "Los estudiantes traducen a bloques y verifican ejecutando.\n" +
      "Variante: desconocido intermedio (“llegó con 5 pasos de más”) para problemas inversos.",
  },
  {
    id: "mat-10",
    area: "matematicas",
    topic: "Datos y azar",
    label: "¿Registrar tiempos o intentos y construir tablas simples?",
    answer:
      "Cada equipo anota intentos hasta lograr un reto (sin nombres en la tabla, solo “equipo A”).\n" +
      "Construyan tabla frecuencias o gráfico de barras en cuaderno o pizarra.\n" +
      "Discutan tendencia central con preguntas guiadas: ¿qué valor se repite más?",
  },
  {
    id: "mat-11",
    area: "matematicas",
    topic: "Razonamiento lógico",
    label: "¿Vincular “si-entonces” matemático con condicionales en bloques?",
    answer:
      "Parta de frases del aula: “Si llueve, entonces…” y tradúzcalas a “Si sensor < 10 cm, entonces retroceder”.\n" +
      "Refuerce que el condicional es una regla, no una opinión.\n" +
      "Conecte con tablas de verdad sencillas o con lenguaje algebraico introductorio según su plan.",
  },
  {
    id: "mat-12",
    area: "matematicas",
    topic: "Espacio y posición",
    label: "¿Reforzar adelante, atrás, izquierda, derecha con el robot?",
    answer:
      "Use una cuadrícula en el suelo. Un alumno da órdenes verbales; otro coloca bloques o ejecuta.\n" +
      "Cambie la orientación del robot y pregunte si la “derecha” del robot es la misma que la del estudiante.\n" +
      "Desarrolla perspectiva espacial clave para geometría y navegación.",
  },
  {
    id: "mat-13",
    area: "matematicas",
    topic: "Planificación",
    label: "¿Cuánto dura una actividad matemática sólida con OTTO en sexto año?",
    answer:
      "Planifique 35-45 min de trabajo focal más 10-15 min de organización, cierre y orden.\n" +
      "Reserve tiempo para registro en tabla o cuaderno y discusión grupal.\n" +
      "Si la sesión es más corta, reduzca la meta técnica, no la parte matemática de justificación.",
  },
  {
    id: "mat-14",
    area: "matematicas",
    topic: "Planificación",
    label: "¿Cómo atender distintos ritmos dentro del mismo curso de sexto año?",
    answer:
      "Misma consigna con tres niveles de apoyo: guía paso a paso, guía semiabierta y reto con extensión.\n" +
      "Rotación de roles para que todos pasen por programación y por explicación oral.\n" +
      "Use rúbricas con expectativas diferenciadas, no una sola nota para todos los perfiles.",
  },
  {
    id: "mat-15",
    area: "matematicas",
    topic: "Evaluación",
    label: "¿Cómo evaluar comprensión matemática sin solo la nota del código?",
    answer:
      "Observe explicación oral: ¿pueden justificar por qué eligieron N pasos?\n" +
      "Use rúbrica: representación, estrategia, comunicación, uso del robot.\n" +
      "Priorice formativa en taller; deje sumativa para instrumentos acordados en su establecimiento.",
  },
  {
    id: "mat-16",
    area: "matematicas",
    topic: "Errores frecuentes",
    label: "¿Errores típicos al mezclar matemática y robótica?",
    answer:
      "Confundir pasos del programa con unidades de medida: aclare que “un bloque avanzar” no es siempre 1 cm.\n" +
      "Saltar la estimación y ir directo a probar: pierden sentido del número.\n" +
      "Corrija re-enfocando la pregunta matemática antes de depurar el código.",
  },
  {
    id: "mat-17",
    area: "matematicas",
    topic: "Materiales",
    label: "¿Combinar material concreto (fichas, regla) con OTTO en una sesión?",
    answer:
      "Use el concreto para planificar en mesa y el robot para validar en el suelo.\n" +
      "Transición explícita: “Pasamos del dibujo al mundo real”.\n" +
      "Reduce frustración cuando el robot no obedece: vuelven al modelo concreto.",
  },
  {
    id: "mat-18",
    area: "matematicas",
    topic: "Currículo",
    label: "¿Cómo alinear la clase con los objetivos oficiales sin citar referencias equivocadas?",
    answer:
      "Revise el programa de estudio vigente en su establecimiento y marque en su planilla qué objetivos trabaja, con la redacción oficial.\n" +
      "En clase puede decir: “Esto apoya el eje de números, geometría o datos según su planificación de sexto año”.\n" +
      "Este asistente no sustituye el documento curricular oficial.",
  },
  {
    id: "mat-19",
    area: "matematicas",
    topic: "Trabajo colaborativo",
    label: "¿Roles matemáticos en equipos con un solo robot?",
    answer:
      "“Estratega” (plan numérica), “Programador”, “Verificador” (comprueba con pista), “Comunicador” (explica al curso).\n" +
      "Rote cada 8-10 minutos.\n" +
      "Todos deben justificar una decisión matemática por turno.",
  },
  {
    id: "mat-20",
    area: "matematicas",
    topic: "Cierre",
    label: "¿Cierre reflexivo cuantitativo después del taller?",
    answer:
      "Tres preguntas: ¿Qué número fue clave hoy? ¿Qué estrategia repetirían? ¿Qué medirían distinto mañana?\n" +
      "Anote respuestas agregadas en pizarra.\n" +
      "Conecte con la clase siguiente de matemática sin robot.",
  },

  // —— Tecnología ——
  {
    id: "tec-01",
    area: "tecnologia",
    topic: "Armado y taller",
    label: "¿Cómo estructurar la primera sesión de armado OTTO DIY?",
    answer:
      "Muestre el resultado final y el manual resumido. Organicen mesas por etapas (piernas, cuerpo, cabeza).\n" +
      "Checkpoint cada 15 min: ¿todos tienen la misma pieza lista?\n" +
      "Cierre con lista de pendientes y responsables de grupo, sin registrar datos personales de estudiantes en sistemas abiertos.",
  },
  {
    id: "tec-02",
    area: "tecnologia",
    topic: "Seguridad",
    label: "¿Normas mínimas de seguridad en taller con kits?",
    answer:
      "Pilas fuera hasta que cableado esté revisado; tijeras y cutters solo con adulto; comer lejos de componentes.\n" +
      "Señalética simple: “Manos secas”, “Apagar antes de desconectar”.\n" +
      "Tenga kit de primeros auxilios básico y plan de evacuación visible.",
  },
  {
    id: "tec-03",
    area: "tecnologia",
    topic: "Calibración",
    label: "¿Qué comunicar a los estudiantes sobre calibración de servos SG90?",
    answer:
      "Explique que el “centro” mecánico debe coincidir con el centro lógico antes de atornillar brazos.\n" +
      "Use el script de calibración sugerido en la documentación del kit; un adulto supervisa la conexión USB.\n" +
      "Si algo vibra o forcejea, detener y recalibrar enseña hábito de mantenimiento.",
  },
  {
    id: "tec-04",
    area: "tecnologia",
    topic: "Diagnóstico",
    label: "¿Cómo convertir un fallo en aprendizaje (robot no camina bien)?",
    answer:
      "Checklist en pizarra: batería, cables invertidos, tornillo demasiado apretado, calibración.\n" +
      "Equipos tachan lo descartado; documentan la causa encontrada.\n" +
      "Valorice el proceso de diagnóstico como evidencia de aprendizaje tecnológico.",
  },
  {
    id: "tec-05",
    area: "tecnologia",
    topic: "Programación visual",
    label: "¿Cómo arrancar la programación por bloques en sexto año?",
    answer:
      "Primera sesión: un bloque “adelante”, ver resultado, documentar en una línea qué hizo el robot.\n" +
      "Segunda: combinar dos movimientos y una pausa o sonido si la plataforma lo permite.\n" +
      "Exija leer en voz alta la secuencia antes de cargar; use íconos y glosario en pared de apoyo.",
  },
  {
    id: "tec-06",
    area: "tecnologia",
    topic: "Programación visual",
    label: "¿Progresión de 2-3 bloques hacia secuencias más largas?",
    answer:
      "Semana 1: dos movimientos y predicción escrita. Semana 2: agregar pausa o sonido. Semana 3: repetir la misma secuencia dos veces duplicando bloques antes de introducir el bucle.\n" +
      "Pida predicción antes de cargar al robot.\n" +
      "Refuerce orden temporal y trazabilidad del programa como base de algoritmos.",
  },
  {
    id: "tec-07",
    area: "tecnologia",
    topic: "Programación visual",
    label: "¿Introducir bucles simples con estudiantes de sexto año?",
    answer:
      "Parta de una tarea repetitiva real (por ejemplo cuatro lados de un cuadrado). Cuente repeticiones en papel y luego use el bloque repetir.\n" +
      "Comparen programa largo vs programa con bucle.\n" +
      "Discutan eficiencia, legibilidad del código y posibles errores off-by-one.",
  },
  {
    id: "tec-08",
    area: "tecnologia",
    topic: "Sensores",
    label: "¿Primera actividad con sensor ultrasónico y condicional?",
    answer:
      "Configure un obstáculo fijo. Objetivo: “si está cerca, retroceder”. Prueben umbrales distintos.\n" +
      "Registren en tabla qué valor funciona mejor (distancia de clase).\n" +
      "Relacione con sistemas de seguridad del mundo real.",
  },
  {
    id: "tec-09",
    area: "tecnologia",
    topic: "Resolución de problemas",
    label: "¿El robot no se mueve: qué revisar primero con estudiantes?",
    answer:
      "¿Está encendido? ¿Cable de datos vs alimentación? ¿Puerto correcto? ¿Programa cargado?\n" +
      "Evite que el docente resuelva solo: el equipo lee checklist.\n" +
      "Documente causas frecuentes en un cartel de aula.",
  },
  {
    id: "tec-10",
    area: "tecnologia",
    topic: "Resolución de problemas",
    label: "¿Sensor no reacciona: pistas pedagógicas?",
    answer:
      "Superficie demasiado blanda o absorbente; ángulo; obstáculo fuera de cono; ruido eléctrico.\n" +
      "Prueben con libro rígido a distancia conocida.\n" +
      "Enseñe limitaciones tecnológicas como contenido, no como fallo.",
  },
  {
    id: "tec-11",
    area: "tecnologia",
    topic: "Organización del aula",
    label: "¿Distribuir 10-12 kits en un aula estándar?",
    answer:
      "Un kit por equipo de 3-4; cajas numeradas con inventario visible.\n" +
      "Zona de prueba común delimitada reduce cables cruzados.\n" +
      "Fin de clase: checklist de piezas en 5 min con música o temporizador.",
  },
  {
    id: "tec-12",
    area: "tecnologia",
    topic: "Organización del aula",
    label: "¿Una tablet por grupo o rotación por estaciones?",
    answer:
      "Tablet por grupo acelera pero exige más fiscalización digital.\n" +
      "Estaciones: programación / prueba / documentación rotan cada 12-15 min.\n" +
      "Elija según cantidad de dispositivos y adultos disponibles.",
  },
  {
    id: "tec-13",
    area: "tecnologia",
    topic: "Logística",
    label: "¿Cuánto tiempo de montaje previo al inicio de clase?",
    answer:
      "Docente: 15-20 min para encender PCs, cargar robots, colocar pista.\n" +
      "Estudiantes: no más de 5 min para sacar kits si el protocolo está enseñado.\n" +
      "Primera vez del año: reserve doble tiempo.",
  },
  {
    id: "tec-14",
    area: "tecnologia",
    topic: "Privacidad y datos",
    label: "¿Cómo documentar avance sin datos personales de menores?",
    answer:
      "Use ID de kit o código de equipo, no nombres ni fotos identificables sin autorización institucional.\n" +
      "Portafolios agregados por curso con fotos de manos o robot solo.\n" +
      "Alinee con la política de protección de datos y la UTP del establecimiento.",
  },
  {
    id: "tec-15",
    area: "tecnologia",
    topic: "Currículo",
    label: "¿Vincular con los objetivos de Tecnología según su programa?",
    answer:
      "Identifique en su planificación oficial habilidades de resolución de problemas, uso de TIC o pensamiento computacional según corresponda.\n" +
      "Registre en plan de clase qué evidencia dejará (foto de pizarra, rúbrica grupal).\n" +
      "Este texto es orientación; valide con su jefatura técnica.",
  },
  {
    id: "tec-16",
    area: "tecnologia",
    topic: "Pensamiento computacional",
    label: "¿Actividades de descomposición sin pantalla?",
    answer:
      "Escriban algoritmo en fichas de papel antes de tocar la tablet.\n" +
      "Un alumno es “robot humano” que ejecuta órdenes literales.\n" +
      "Refuerza que el pensamiento computacional no es solo código.",
  },
  {
    id: "tec-17",
    area: "tecnologia",
    topic: "Proyecto",
    label: "¿Desafío abierto para cerrar la unidad?",
    answer:
      "Problema mal definido a propósito: “hacer que OTTO ayude en el aula”. Negocien criterios de éxito.\n" +
      "Presentaciones breves tipo feria; visitantes hacen una pregunta técnica.\n" +
      "Evalúe proceso y producto con pesos explícitos.",
  },
  {
    id: "tec-18",
    area: "tecnologia",
    topic: "Mantenimiento",
    label: "¿Mantenimiento básico en colegio sin laboratorio?",
    answer:
      "Kit de tornillos de repuesto, alcohol isopropílico para contactos, baterías etiquetadas con fecha.\n" +
      "Calendario: revisión mensual de cables pelados.\n" +
      "Escale a Innova UTEM o al proveedor del programa para piezas mayores.",
  },
  {
    id: "tec-19",
    area: "tecnologia",
    topic: "Apoyo docente",
    label: "¿Qué hacer si no hay docente de computación en el establecimiento?",
    answer:
      "Parta de guías paso a paso y videos del repositorio pedagógico.\n" +
      "Empareje con otro colegio piloto para dudas entre pares.\n" +
      "Solicite capacitación a la red del programa o al HUB Innova cuando exista convocatoria.",
  },
  {
    id: "tec-20",
    area: "tecnologia",
    topic: "Integración curricular",
    label: "¿Misma sesión tecnología y matemática con OTTO?",
    answer:
      "Objetivo doble explícito en pizarra; mitad tiempo modelado matemático, mitad implementación.\n" +
      "Un solo producto: informe corto con gráfico + captura de programa (sin datos personales).\n" +
      "Coordine con colega si hay dos asignaturas distintas.",
  },

  // —— General / STEAM ——
  {
    id: "gen-01",
    area: "general",
    topic: "Marco STEAM",
    label: "¿Qué significa una clase STEAM con OTTO en la práctica?",
    answer:
      "Integra ciencia (sensor, fuerzas), tecnología (programación), ingeniería (armado, prueba), arte (diseño, narrativa) y matemática (medición, lógica).\n" +
      "No exige las cinco letras cada día; elija 2-3 ejes por sesión.\n" +
      "El robot es contexto motivador, no fin en sí mismo.",
  },
  {
    id: "gen-02",
    area: "general",
    topic: "Roles y equipos",
    label: "¿Roles sugeridos en grupos de 4?",
    answer:
      "Facilitador del tiempo, constructor/programador, documentalista (sin datos personales), presentador.\n" +
      "Contrato grupal firmado en una hoja: normas y metas de la sesión.\n" +
      "Rote roles cada clase para equidad de experiencias.",
  },
  {
    id: "gen-03",
    area: "general",
    topic: "Evaluación",
    label: "¿Evaluación formativa sin sobrecargar con notas?",
    answer:
      "Semáforo de comprensión, pares revisan checklist, profesor circula con rúbrica de una fila por equipo.\n" +
      "Retroalimentación oral inmediata vale más que comentario escrito tardío.\n" +
      "Guarde evidencias agregadas para reuniones de nivel.",
  },
  {
    id: "gen-04",
    area: "general",
    topic: "Evaluación",
    label: "¿Rúbrica simple para proyecto robot de dos semanas?",
    answer:
      "Criterios ejemplo: planificación, funcionamiento parcial o total, colaboración, comunicación.\n" +
      "Niveles 1-4 con descriptores observables (“explica con diagrama” vs “solo muestra”).\n" +
      "Comparta rúbrica el día uno.",
  },
  {
    id: "gen-05",
    area: "general",
    topic: "Inclusión",
    label: "¿Pistas para incluir estudiantes con NEE en taller robot?",
    answer:
      "Roles ajustados a fortalezas (manipulación fina vs dirección verbal).\n" +
      "Material ampliado, temporizadores visuales, asiento preferencial cerca del kit.\n" +
      "Coordine con equipo PIE del establecimiento; este texto no reemplaza planificación individual.",
  },
  {
    id: "gen-06",
    area: "general",
    topic: "Diferenciación",
    label: "¿Diferenciar sin crear tres tareas distintas?",
    answer:
      "Misma meta, tres niveles de apoyo: guía cerrada, guía semiabierta, reto abierto.\n" +
      "Extensiones para quien termina: documentar, enseñar a otro grupo, optimizar código.\n" +
      "Evite comparaciones públicas de velocidad.",
  },
  {
    id: "gen-07",
    area: "general",
    topic: "Planificación",
    label: "¿Metas SMART para un ciclo de 4 semanas con Mi Primer Robot?",
    answer:
      "Específico: p. ej. “Todos los equipos logran bucle con sensor”. Medible con checklist.\n" +
      "Alcanzable con los kits disponibles; relevante al objetivo que priorice; temporal con hitos semanales.\n" +
      "Revise al final de semana 2 y ajuste.",
  },
  {
    id: "gen-08",
    area: "general",
    topic: "Comunicación",
    label: "¿Mensaje breve para apoderados sobre el taller?",
    answer:
      "Explique propósito educativo, seguridad, que no se pide información personal del estudiante en la plataforma (ID de kit).\n" +
      "Invítelos a feria de cierre si corresponde.\n" +
      "Canal oficial del colegio siempre.",
  },
  {
    id: "gen-09",
    area: "general",
    topic: "Apoyo institucional",
    label: "¿Dónde apoyarse cuando falta pieza o capacitación?",
    answer:
      "Coordinador UTP, oficina del programa o HUB Innova UTEM según convenio vigente.\n" +
      "Documente faltantes con foto y número de kit.\n" +
      "No improvise repuestos incompatibles con el manual oficial.",
  },
  {
    id: "gen-10",
    area: "general",
    topic: "Espacio",
    label: "¿Sala maker vs aula tradicional para OTTO?",
    answer:
      "Sala maker ideal por bancos y herramientas; aula tradicional funciona con alfombra de prueba y reglas claras de circulación.\n" +
      "Proteja piso y enchufes; delimité zona de prueba.\n" +
      "Rotación a patio cubierto puede ser opción en buen tiempo.",
  },
  {
    id: "gen-11",
    area: "general",
    topic: "Tiempo",
    label: "¿Estructura sugerida para 45 vs 90 minutos?",
    answer:
      "45 min: 5 apertura, 25 trabajo guiado, 10 cierre, 5 orden.\n" +
      "90 min: agregue bloque de investigación libre o feria interna de mitad de tiempo.\n" +
      "Incluya siempre cierre metacognitivo.",
  },
  {
    id: "gen-12",
    area: "general",
    topic: "Calendario escolar",
    label: "¿Cómo arrancar el año con el programa robot?",
    answer:
      "Semana 1: normas y conocimiento del kit. Semana 2-3: armado guiado. Semana 4+: programación progresiva.\n" +
      "No acelere armado sin comprensión de piezas.\n" +
      "Alinee con ferias escolares para showcase.",
  },
  {
    id: "gen-13",
    area: "general",
    topic: "Integración CIENCIAS",
    label: "¿Conectar OTTO con ciencias naturales?",
    answer:
      "Sensor como ecolocalización simplificada; fricción en superficies; energía en pilas.\n" +
      "Experimentos controlados: misma rampa, distinto material.\n" +
      "Registren hipótesis antes de probar.",
  },
  {
    id: "gen-14",
    area: "general",
    topic: "Arte y diseño",
    label: "¿Integrar artes visuales con el cuerpo de OTTO?",
    answer:
      "Diseño de “personalidad”, paleta institucional Innova/UTEM, máscaras seguras que no bloqueen sensores.\n" +
      "Presentación oral del personaje refuerza lenguaje.\n" +
      "Cuidado: no excluir a quien prefiere no dibujar; ofrezca rol de narrador.",
  },
  {
    id: "gen-15",
    area: "general",
    topic: "Motivación",
    label: "¿Gamificación ligera sin competencia tóxica?",
    answer:
      "Insignias por hábitos: “diagnóstico claro”, “código legible”, “ayuda a otro equipo”.\n" +
      "Evite tablas públicas de ranking por velocidad.\n" +
      "Celebre mejoras respecto del intento anterior.",
  },
  {
    id: "gen-16",
    area: "general",
    topic: "Convivencia",
    label: "¿Normas de convivencia específicas del taller?",
    answer:
      "Una voz a la vez en programación; no tocar kit de otro grupo sin permiso; reportar pieza perdida de inmediato.\n" +
      "Acuerdos co-creados el primer día.\n" +
      "Sanciones alineadas al reglamento interno del colegio.",
  },
  {
    id: "gen-17",
    area: "general",
    topic: "Logística",
    label: "¿Qué hacer si falta una pieza del kit?",
    answer:
      "Detenga el uso del servo o módulo afectado; evite forzar.\n" +
      "Marque kit como “limitado” y asigne tarea alternativa (programación en simulación o papel).\n" +
      "Reporte con inventario y foto a quien gestione kits en su red.",
  },
  {
    id: "gen-18",
    area: "general",
    topic: "Metodología",
    label: "¿Trabajo colaborativo obligatorio o permitir individual?",
    answer:
      "Robótica educativa suele ser grupal por costo y por aprendizaje social.\n" +
      "Permita momentos individuales de reflexión escrita.\n" +
      "Si un estudiante requiere individual, defina rol técnico claro y apoyo adulto.",
  },
  {
    id: "gen-19",
    area: "general",
    topic: "Privacidad",
    label: "¿Seguimiento de progreso sin identificar menores en sistemas?",
    answer:
      "Use ID de kit y métricas agregadas por curso como plantea el modelo del proyecto.\n" +
      "No asocie kit a nombre en plataformas abiertas.\n" +
      "Consulte normativa y protocolos del establecimiento.",
  },
  {
    id: "gen-20",
    area: "general",
    topic: "Retroalimentación",
    label: "¿Retroalimentación oral que mejore el trabajo siguiente?",
    answer:
      "Describa lo observado, una fortaleza, una mejora concreta, una pregunta para pensar.\n" +
      "Evite elogios genéricos (“muy bien”) sin referente.\n" +
      "Deje 60 segundos para que el equipo reformule su plan.",
  },

  // —— Plataforma web y clase paso a paso ——
  {
    id: "pltf-01",
    area: "plataforma",
    topic: "Mapa de la app (docente)",
    label: "¿Qué hace cada sección del menú lateral del profesor?",
    answer:
      "1) Panel de Cursos: resumen de progreso agregado y tabla por curso/kit (datos de ejemplo en modo demo).\n" +
      "2) Recursos Pedagógicos: listado para buscar guías y materiales; use la búsqueda antes de clase.\n" +
      "3) Chatbot Assistant (esta pantalla): orientación pedagógica y uso de la plataforma; elija área y pregunta.\n" +
      "4) Telemetría de red: vista de indicadores agregados para seguimiento institucional.\n" +
      "Desde la portada pública también puede entrar por “Profesores” y luego al dashboard.",
  },
  {
    id: "pltf-02",
    area: "plataforma",
    topic: "Antes de la clase",
    label: "¿Checklist rápido para que la sesión con la app funcione bien?",
    answer:
      "1) Compruebe red y navegador actualizado en los equipos del aula.\n" +
      "2) Abra usted primero la ruta de estudiante (véase la guía de acceso) y verifique que carga el tablero “Mi Centro de Misiones”.\n" +
      "3) Tenga el robot, pilas y espacio de prueba listos antes de pasar a programación en pantalla.\n" +
      "4) Proyecte o escriba en pizarra la ruta y el ID de kit que usarán (en entorno de prueba suele usarse 0000 según la demo).\n" +
      "5) Si algo falla, recargue la página; en desarrollo local confirme que el servidor de la app está en marcha.",
  },
  {
    id: "pltf-03",
    area: "plataforma",
    topic: "Acceso estudiantes",
    label: "¿Paso a paso: cómo entran los estudiantes a la plataforma?",
    answer:
      "1) En el navegador vayan a la sección Estudiantes desde la página de inicio o abran la ruta /estudiante.\n" +
      "2) En el campo del ID del kit escriban el código que usted asignó (en la demo de prueba suele ser 0000).\n" +
      "3) Pulsen “¡Entrar a Jugar!”: si el ID no coincide con el configurado, la app mostrará un aviso.\n" +
      "4) Tras el ingreso llegan al tablero “Mi Centro de Misiones” con las tarjetas de módulos.\n" +
      "Recuerde: el flujo está pensado sin pedir datos personales del menor; solo el identificador del kit.",
  },
  {
    id: "pltf-04",
    area: "plataforma",
    topic: "Vista estudiante",
    label: "¿Qué ven los alumnos en “Mi Centro de Misiones” y en qué orden conviene trabajar?",
    answer:
      "Arriba ven racha de puntos, nivel y progreso (la app puede cargar valores desde el servidor).\n" +
      "Hay tres bloques principales:\n" +
      "· Manual de Armado: guía del hardware; conviene usarlo la primera vez que montan o repasan OTTO.\n" +
      "· Zona de Programación: editor por bloques (Blockly); úselo cuando el armado esté estable.\n" +
      "· Mis Insignias / nivel: refuerzo motivacional; cierra la sesión mencionando qué lograron.\n" +
      "Orden sugerido sesión inicial: Armado (revisión) → Programación corta → cierre con reflexión.",
  },
  {
    id: "pltf-05",
    area: "plataforma",
    topic: "Manual de armado en pantalla",
    label: "¿Cómo guiar el módulo Manual de Armado dentro de la app?",
    answer:
      "1) Desde el tablero, entren a la tarjeta “Manual de Armado” (Continuar Guía).\n" +
      "2) Se muestra el folleto en un visor embebido; si no carga bien, usen el enlace “Abrir PDF en otra pestaña” bajo el visor.\n" +
      "3) En aula, alternen pantalla completa del PDF con el robot físico: un paso en pantalla, un paso en mesa.\n" +
      "4) Pida a cada equipo señalar en el PDF qué paso van antes de tocar tornillos críticos.\n" +
      "5) Guarde 5 min finales para verificar que todos cerraron el visor o descargaron si hace falta trabajo en casa.",
  },
  {
    id: "pltf-06",
    area: "plataforma",
    topic: "Programación en la app",
    label: "¿Cómo orientar la “Zona de Programación” (Blockly)?",
    answer:
      "1) Entren con “Abrir Editor Blockly” desde la tarjeta correspondiente.\n" +
      "2) Primera vez: demuestre arrastrar un bloque de movimiento, conectar y ejecutar (si la integración con robot está activa en su entorno).\n" +
      "3) Pida que escriban en el cuaderno la secuencia en palabras antes de pasarla a bloques.\n" +
      "4) Refuerce guardar o anotar el programa si la plataforma lo permite en su versión.\n" +
      "5) Si la pantalla es pequeña, una tablet por pareja suele funcionar mejor que muchos apretados en un solo monitor.",
  },
  {
    id: "pltf-07",
    area: "plataforma",
    topic: "Clase modelo (90 min)",
    label: "¿Ejemplo de clase de 90 minutos usando app + robot?",
    answer:
      "0–10 min: Apertura, normas de taller, acceso a /estudiante y verificación de que todos ven “Mi Centro de Misiones”.\n" +
      "10–25 min: Manual de Armado en pantalla + ajuste físico; checkpoint grupal.\n" +
      "25–40 min: Primer programa en Zona de Programación (dos o tres bloques).\n" +
      "40–55 min: Prueba en pista con robot; registro de qué funcionó.\n" +
      "55–70 min: Reto corto (sensor o repetición) según su plan.\n" +
      "70–85 min: Usted recorre con Panel de Cursos o vista proyectada el progreso agregado si lo usa con los estudiantes.\n" +
      "85–90 min: Cierre: tres preguntas orales y tarea de anotar una mejora para la próxima sesión.",
  },
  {
    id: "pltf-08",
    area: "plataforma",
    topic: "Clase corta (45 min)",
    label: "¿Cómo recortar el mismo modelo a 45 minutos?",
    answer:
      "0–5 min: Entrada y login estudiantil.\n" +
      "5–15 min: Solo un tramo del Manual de Armado (revisión, no armado completo si ya lo conocen).\n" +
      "15–30 min: Un único objetivo en Blockly (p. ej. avanzar y girar).\n" +
      "30–40 min: Prueba en suelo con un kit por grupo rotando.\n" +
      "40–45 min: Cierre rápido y deber: captura o dibujo del programa.\n" +
      "Deje Recursos Pedagógicos abiertos en su equipo para no perder tiempo buscando durante la clase.",
  },
  {
    id: "pltf-09",
    area: "plataforma",
    topic: "Durante la clase (docente)",
    label: "¿Cómo usar el Panel de Cursos mientras enseña?",
    answer:
      "1) Antes de que entren los estudiantes, abra Panel de Cursos en su equipo o proyector secundario.\n" +
      "2) Revise estudiantes activos, progreso global y la tabla por curso/kit para detectar retrasos.\n" +
      "3) No lea números en voz alta de forma comparativa; use los datos para decidir a qué grupo acercarse.\n" +
      "4) Si la tabla está vacía o en error, recargue; en demo los datos pueden ser estáticos.\n" +
      "5) Combine esta vista con una lista impresa de IDs de kit por mesa para ubicar rápido a cada equipo.",
  },
  {
    id: "pltf-10",
    area: "plataforma",
    topic: "Recursos en la app",
    label: "¿Cómo sacar provecho a Recursos Pedagógicos desde la web?",
    answer:
      "1) Entre a Recursos Pedagógicos en el menú lateral.\n" +
      "2) Use la búsqueda por título o categoría antes de la unidad y descargue o abra lo que necesite.\n" +
      "3) Comparta pantalla solo el recurso elegido; evite mostrar listas largas que distraen.\n" +
      "4) Relacione cada archivo con el módulo de la app (armado vs código) diciendo “esto va con la tarjeta verde/azul del tablero”.\n" +
      "5) Guarde en favoritos del navegador la ficha que más repite para ahorrar clics.",
  },
  {
    id: "pltf-11",
    area: "plataforma",
    topic: "Problemas comunes",
    label: "¿Qué hacer si la app no carga, el PDF en blanco o no hay datos?",
    answer:
      "1) Recargar con F5 o botón del navegador; probar otra ventana de incógnito solo si sospecha caché.\n" +
      "2) PDF: usar siempre “Abrir PDF en otra pestaña” bajo el visor de armado.\n" +
      "3) Si las tarjetas del tablero no muestran puntos, compruebe conexión; la API puede fallar y la app deja valores por defecto.\n" +
      "4) En instalación local, verifique que el proyecto frontend está ejecutándose según la guía del repositorio.\n" +
      "5) Tenga plan B: misma actividad con papel (dibujar bloques) hasta restablecer la red.",
  },
  {
    id: "pltf-12",
    area: "plataforma",
    topic: "Primera semana",
    label: "¿Plan intuitivo de tres días con esta plataforma y OTTO?",
    answer:
      "Día 1 — Conocer la app: login, recorrido por “Mi Centro de Misiones”, sin soldar ni apurar armado; cierre con dibujo del robot.\n" +
      "Día 2 — Armado guiado: Manual de Armado pantalla + mesa; meta: una subestructura lista y checklist de tornillos.\n" +
      "Día 3 — Primer código: Zona de Programación, un movimiento visible; conecte con una meta matemática simple (pasos o distancia).\n" +
      "Entre días, use esta misma pantalla de orientación para preparar preguntas en Matemática o Tecnología.\n" +
      "Proyecte en la primera fila la URL correcta para que nadie busque en buscadores genéricos.",
  },
];

const byId = new Map(ORIENTATION_QUESTIONS.map((q) => [q.id, q]));

export function getQuestionById(id: string): OrientationQuestion | undefined {
  return byId.get(id);
}

export function listOrientationQuestionMeta(): Pick<
  OrientationQuestion,
  "id" | "area" | "topic" | "label"
>[] {
  return ORIENTATION_QUESTIONS.map(({ id, area, topic, label }) => ({
    id,
    area,
    topic,
    label,
  }));
}

export function groupMetaByArea(
  meta: ReturnType<typeof listOrientationQuestionMeta>,
): Record<OrientationArea, typeof meta> {
  const empty: Record<OrientationArea, typeof meta> = {
    matematicas: [],
    tecnologia: [],
    general: [],
    plataforma: [],
  };
  for (const m of meta) {
    empty[m.area].push(m);
  }
  return empty;
}
