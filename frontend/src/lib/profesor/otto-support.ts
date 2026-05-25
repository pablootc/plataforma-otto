export type OttoSupportTopic =
  | "vision_general"
  | "programacion_blockly"
  | "calibracion"
  | "carga_codigo"
  | "hardware"
  | "kid_friendly"
  | "troubleshooting";

export type OttoSupportArea = "soporte";

export interface OttoSupportArticle {
  id: string;
  topic: OttoSupportTopic;
  title: string;
  summary: string;
  keywords: string[];
  answer: string;
  sources: string[];
}

export interface OttoSupportQuestion {
  id: string;
  area: OttoSupportArea;
  topic: string;
  label: string;
  articleId: string;
}

export const OTTO_SUPPORT_ARTICLES: OttoSupportArticle[] = [
  {
    id: "otto-overview",
    topic: "vision_general",
    title: "Qué es OTTO DIY",
    summary: "Robot 3D printable, open source, compatible con Arduino y placas ESP.",
    keywords: ["otto", "diy", "robot", "3d", "arduino", "esp", "opensource", "open source"],
    answer:
      "OTTO DIY es un robot educativo 3D printable y de código abierto. La base del proyecto es compatible con Arduino y con placas ESP, y el ecosistema oficial incluye software, librerías y ejemplos para montar, calibrar y programar el robot.",
    sources: [
      "https://github.com/ottodiy",
      "https://www.ottodiy.com/blog/programmable-robot-otto",
    ],
  },
  {
    id: "otto-blockly",
    topic: "programacion_blockly",
    title: "Uso de Otto Blockly",
    summary: "Entorno visual para generar C/C++, compilar y subir el código a microcontroladores.",
    keywords: ["blockly", "bloques", "programar", "programacion visual", "c++", "subir", "compilar", "upload"],
    answer:
      "Otto Blockly es el entorno visual oficial de programación por bloques para OTTO. Permite generar código C/C++, compilarlo y subirlo al microcontrolador. El flujo recomendado es abrir un ejemplo, conectar la placa, seleccionar la board y el puerto USB, y luego pulsar Upload.",
    sources: [
      "https://github.com/OttoDIY/blockly",
      "https://www.ottodiy.com/software/",
    ],
  },
  {
    id: "otto-kids",
    topic: "kid_friendly",
    title: "Otto Blockly para el aula",
    summary: "Herramienta pensada para niños y principiantes, con ejemplos listos.",
    keywords: ["kids", "niños", "aula", "escuela", "educacion", "principiantes"],
    answer:
      "La documentación oficial describe Otto Blockly como un entorno pensado para usuarios principiantes y para enseñanza. Para el aula, conviene partir con un ejemplo ya hecho, pedir que identifiquen qué bloque mueve, cuál gira y qué bloque repite, y recién después modificar secuencias pequeñas.",
    sources: [
      "https://www.ottodiy.com/blog/teach",
      "https://github.com/OttoDIY/blockly",
    ],
  },
  {
    id: "otto-calibration",
    topic: "calibracion",
    title: "Calibración de servos",
    summary: "Servos centrados a 90° y ajustes pequeños hasta lograr una postura estable.",
    keywords: ["calibracion", "calibrar", "servo", "servos", "90", "trim", "eeprom", "pierna", "pies", "camina", "vibra"],
    answer:
      "Para calibrar OTTO, primero hay que centrar correctamente los servos en torno a 90° y montar el brazo con la pieza bien alineada. Luego se ajustan los valores con pasos pequeños, probando entre una corrección y otra. El flujo oficial usa bloques de calibración en Otto Blockly y, si se desea guardar el ajuste, puede grabarse en EEPROM.",
    sources: [
      "https://www.ottodiy.com/blog/calibration",
      "https://www.ottodiy.com/blog/5-ways-to-calibrate-biped-robots-like-otto",
    ],
  },
  {
    id: "otto-upload",
    topic: "carga_codigo",
    title: "Problemas al compilar o subir",
    summary: "Revisar board, puerto USB, librerías y variante de bootloader.",
    keywords: ["compilar", "upload", "subir", "arduino nano", "puerto", "usb", "bootloader", "optiboot", "nano"],
    answer:
      "Cuando Otto Blockly no compila o no sube el programa, revisa tres cosas: que la placa esté bien seleccionada, que el puerto USB corresponda al robot conectado y que uses una versión compatible de la placa. La comunidad oficial reporta casos con variantes de Arduino Nano y bootloaders Optiboot, así que ese es un primer sospechoso si el upload falla.",
    sources: [
      "https://github.com/OttoDIY/blockly/issues/2",
      "https://github.com/OttoDIY/blockly",
    ],
  },
  {
    id: "otto-hardware",
    topic: "hardware",
    title: "Componentes frecuentes",
    summary: "Micro servos SG90, Arduino Nano y el montaje físico importan mucho.",
    keywords: ["sg90", "nano", "hardware", "servo sg90", "placa", "cables", "bateria", "obstaculo", "sensor"],
    answer:
      "En el robot OTTO clásico suelen aparecer micro servos SG90 de 9g y una placa tipo Arduino Nano. Si el robot se mueve mal, normalmente hay que revisar el centrado de servos, el orden del cableado, la fuente de alimentación y la fijación mecánica antes de culpar al código.",
    sources: [
      "https://www.ottodiy.com/blog/programmable-robot-otto",
      "https://www.ottodiy.com/blog/faq",
    ],
  },
  {
    id: "otto-troubleshooting",
    topic: "troubleshooting",
    title: "Diagnóstico rápido",
    summary: "Guía breve para problemas frecuentes del robot y del software.",
    keywords: ["no funciona", "no camina", "no detecta", "error", "no responde", "desconecta", "reset", "reiniciar"],
    answer:
      "Si el robot no responde, revisa en este orden: alimentación, conexión USB, selección de board, puerto correcto, montaje físico y calibración. Si camina torcido, vuelve a centrar los servos; si no sube el código, prueba con otro puerto o confirma la compatibilidad de la placa. Si el sensor o los bloques fallan, vuelve a un ejemplo mínimo para aislar el problema.",
    sources: [
      "https://www.ottodiy.com/blog/faq",
      "https://www.ottodiy.com/blog/calibration",
    ],
  },
];

export const OTTO_SUPPORT_AREA_LABELS: Record<OttoSupportArea, string> = {
  soporte: "Soporte OTTO",
};

export const OTTO_SUPPORT_QUESTIONS: OttoSupportQuestion[] = [
  {
    id: "otto-sup-01",
    area: "soporte",
    topic: "Visión general",
    label: "¿Qué es OTTO DIY y para qué sirve en la escuela?",
    articleId: "otto-overview",
  },
  {
    id: "otto-sup-02",
    area: "soporte",
    topic: "Programación",
    label: "¿Cómo usar Otto Blockly para subir el código?",
    articleId: "otto-blockly",
  },
  {
    id: "otto-sup-03",
    area: "soporte",
    topic: "Aula",
    label: "¿Qué sugerencia hay para enseñar con Otto Blockly a estudiantes?",
    articleId: "otto-kids",
  },
  {
    id: "otto-sup-04",
    area: "soporte",
    topic: "Calibración",
    label: "¿Cómo calibrar los servos cuando OTTO camina torcido?",
    articleId: "otto-calibration",
  },
  {
    id: "otto-sup-05",
    area: "soporte",
    topic: "Carga de código",
    label: "¿Qué revisar si no compila o no sube el programa?",
    articleId: "otto-upload",
  },
  {
    id: "otto-sup-06",
    area: "soporte",
    topic: "Diagnóstico",
    label: "¿Qué hago si OTTO no responde o se mueve mal?",
    articleId: "otto-troubleshooting",
  },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function findOttoSupportArticle(prompt: string): OttoSupportArticle | null {
  const input = normalize(prompt);
  let best: OttoSupportArticle | null = null;
  let bestScore = 0;

  for (const article of OTTO_SUPPORT_ARTICLES) {
    let score = 0;
    for (const keyword of article.keywords) {
      if (input.includes(normalize(keyword))) score += 2;
    }
    if (input.includes(normalize(article.title))) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = article;
    }
  }

  return bestScore > 0 ? best : null;
}

export function getOttoSupportArticleById(id: string): OttoSupportArticle | undefined {
  return OTTO_SUPPORT_ARTICLES.find((article) => article.id === id);
}

export function getOttoSupportQuestionById(id: string): OttoSupportQuestion | undefined {
  return OTTO_SUPPORT_QUESTIONS.find((question) => question.id === id);
}

export function listOttoSupportQuestionMeta(): OttoSupportQuestion[] {
  return OTTO_SUPPORT_QUESTIONS.map(({ id, area, topic, label, articleId }) => ({
    id,
    area,
    topic,
    label,
    articleId,
  }));
}

export function formatSupportReply(article: OttoSupportArticle): string {
  return `${article.answer}\n\nFuente sugerida:\n- ${article.sources.join("\n- ")}`;
}
