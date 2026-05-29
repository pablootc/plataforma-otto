import type { BadgeId } from "./badges";
import { getSessionKitId } from "./badges";

export interface Challenge {
  id: string;
  titulo: string;
  descripcion: string;
  instrucciones: string[];
  bloques: string[];
  puntaje: number;
  badgeId?: BadgeId;
  bgColor: string;
  borderColor: string;
  textColor: string;
  iconType: "zap" | "star" | "fire" | "trophy" | "book" | "wrench" | "code";
}

const STORAGE_PREFIX = "otto_challenges_v1";

function challengeStorageKey(): string | null {
  const kitId = getSessionKitId();
  if (!kitId) return null;
  return `${STORAGE_PREFIX}_${kitId.trim().toUpperCase()}`;
}

export const CHALLENGES: readonly Challenge[] = [
  {
    id: "primer-movimiento",
    titulo: "Primer Movimiento",
    descripcion: "Haz que OTTO camine hacia adelante usando los bloques de movimiento.",
    instrucciones: [
      "Configura OTTO (bloque de inicio con los pines del robot)",
      "En la categoría 'OTTO', busca el bloque 'Mover'",
      "Selecciona dirección 'Adelante' y conecta al Loop",
      "Haz clic en 'Verificar Código' cuando termines",
    ],
    bloques: ["OTTO → Mover → Adelante"],
    puntaje: 10,
    bgColor: "bg-blue-400",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
    iconType: "zap",
  },
  {
    id: "gira-otto",
    titulo: "¡Gira, OTTO!",
    descripcion: "Haz que OTTO gire a la izquierda o derecha.",
    instrucciones: [
      "Asegúrate de tener la configuración de OTTO en el Setup",
      "Busca el bloque 'Mover' en la categoría OTTO",
      "Elige 'Girar izquierda' o 'Girar derecha'",
      "Conecta el bloque y verifica",
    ],
    bloques: ["OTTO → Mover → Girar izq/der"],
    puntaje: 15,
    bgColor: "bg-purple-400",
    borderColor: "border-purple-200",
    textColor: "text-purple-700",
    iconType: "star",
  },
  {
    id: "otto-canta",
    titulo: "OTTO Canta",
    descripcion: "Programa a OTTO para que emita un sonido o melodía.",
    instrucciones: [
      "Busca los bloques de sonido (color rosa) en la categoría OTTO",
      "Usa el bloque 'Cantar' para un sonido predefinido",
      "O usa el bloque de nota musical (🎼) para crear un tono",
      "Conecta el bloque al programa y verifica",
    ],
    bloques: ["OTTO → Cantar (Sing)", "OTTO → 🎼 Nota musical"],
    puntaje: 20,
    bgColor: "bg-orange-400",
    borderColor: "border-orange-200",
    textColor: "text-orange-700",
    iconType: "fire",
  },
  {
    id: "bailarin-digital",
    titulo: "Bailarín Digital",
    descripcion: "Crea una coreografía de baile para OTTO.",
    instrucciones: [
      "Busca el bloque 'Bailar' en la categoría OTTO",
      "Elige entre Moonwalk, Crusaito o Flapping",
      "Puedes encadenar varios movimientos de baile",
      "Verifica que el código incluya un baile",
    ],
    bloques: ["OTTO → Bailar → Moonwalk / Crusaito / Flapping"],
    puntaje: 25,
    bgColor: "bg-yellow-400",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    iconType: "trophy",
  },
  {
    id: "ojos-en-camino",
    titulo: "Ojos en el Camino",
    descripcion: "Usa el sensor ultrasónico HC-SR04 para medir distancias.",
    instrucciones: [
      "Busca los bloques de sensor ultrasónico en 'Sensores'",
      "Primero coloca el bloque de configuración del sensor (Trigger + Echo)",
      "Luego usa el bloque de 'Distancia ultrasónica' como valor",
      "Guárdalo en una variable o úsalo en una condición, luego verifica",
    ],
    bloques: ["Sensores → Config. Ultrasónico", "Sensores → Distancia ultrasónica"],
    puntaje: 30,
    bgColor: "bg-teal-400",
    borderColor: "border-teal-200",
    textColor: "text-teal-700",
    iconType: "book",
  },
  {
    id: "esquiva-obstaculos",
    titulo: "Esquiva Obstáculos",
    descripcion: "Combina el sensor con movimiento: si hay obstáculo OTTO gira, si no camina.",
    instrucciones: [
      "Configura el sensor ultrasónico en el Setup",
      "En el Loop, usa el bloque 'Si/Sino' (categoría Lógica)",
      "En la condición: distancia < valor (ej: 20 cm)",
      "Si verdadero: OTTO gira. Si falso: OTTO camina adelante",
    ],
    bloques: ["Lógica → Si/Sino", "Sensores → Distancia", "OTTO → Mover"],
    puntaje: 40,
    bgColor: "bg-red-400",
    borderColor: "border-red-200",
    textColor: "text-red-700",
    iconType: "wrench",
  },
];

export function validateChallenge(challenge: Challenge, code: string): boolean {
  if (!code.trim()) return false;

  switch (challenge.id) {
    case "primer-movimiento":
      return code.includes("Otto.walk(");

    case "gira-otto":
      return code.includes("Otto.turn(");

    case "otto-canta":
      return (
        code.includes("Otto.sing(") ||
        code.includes("Otto._tone(") ||
        code.includes("Otto.bendTones(")
      );

    case "bailarin-digital":
      return (
        code.includes("Otto.moonwalker(") ||
        code.includes("Otto.crusaito(") ||
        code.includes("Otto.flapping(")
      );

    case "ojos-en-camino":
      return (
        code.includes("ultrasound_distance_simple()") ||
        code.includes("ultrasound_distance()")
      );

    case "esquiva-obstaculos": {
      const hasSensor =
        code.includes("ultrasound_distance_simple()") ||
        code.includes("ultrasound_distance()");
      const hasMovement =
        code.includes("Otto.walk(") || code.includes("Otto.turn(");
      return hasSensor && hasMovement;
    }

    default:
      return false;
  }
}

interface ChallengeProgress {
  completedIds: string[];
}

export function loadChallengeProgress(): ChallengeProgress {
  if (typeof window === "undefined") return { completedIds: [] };
  const key = challengeStorageKey();
  if (!key) return { completedIds: [] };
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as ChallengeProgress) : { completedIds: [] };
  } catch {
    return { completedIds: [] };
  }
}

export function markChallengeComplete(id: string): void {
  const key = challengeStorageKey();
  if (!key) return;
  const p = loadChallengeProgress();
  if (p.completedIds.includes(id)) return;
  p.completedIds.push(id);
  try {
    localStorage.setItem(key, JSON.stringify(p));
  } catch { /* noop */ }
}

export function getChallengeTotalPoints(): number {
  const { completedIds } = loadChallengeProgress();
  return CHALLENGES.filter(c => completedIds.includes(c.id)).reduce((sum, c) => sum + c.puntaje, 0);
}
