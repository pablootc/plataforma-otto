export type BadgeId =
  | "manual-abierto"
  | "primer-codigo"
  | "constructor"
  | "perfeccionista"
  | "pionero"
  | "racha-fuego"
  | "master-code";

export interface BadgeDef {
  id: BadgeId;
  nombre: string;
  descripcion: string;
  bgColor: string;
  borderColor: string;
  iconType: "book" | "code" | "wrench" | "star" | "trophy" | "fire" | "zap";
}

const STORAGE_KEY = "otto_badges_v1";

export const BADGES: readonly BadgeDef[] = [
  {
    id: "manual-abierto",
    nombre: "Explorador",
    descripcion: "Abriste el manual de armado",
    bgColor: "bg-blue-400",
    borderColor: "border-blue-200",
    iconType: "book",
  },
  {
    id: "primer-codigo",
    nombre: "Hola, Mundo!",
    descripcion: "Visitaste la zona de programación",
    bgColor: "bg-green-400",
    borderColor: "border-green-200",
    iconType: "code",
  },
  {
    id: "constructor",
    nombre: "Constructor",
    descripcion: "Superaste la mitad del manual",
    bgColor: "bg-yellow-400",
    borderColor: "border-yellow-200",
    iconType: "wrench",
  },
  {
    id: "perfeccionista",
    nombre: "Perfeccionista",
    descripcion: "Completaste el 100% del manual",
    bgColor: "bg-pink-400",
    borderColor: "border-pink-200",
    iconType: "star",
  },
  {
    id: "pionero",
    nombre: "Pionero OTTO",
    descripcion: "Completaste tu primera actividad",
    bgColor: "bg-teal-400",
    borderColor: "border-teal-200",
    iconType: "trophy",
  },
  {
    id: "racha-fuego",
    nombre: "Racha de Fuego",
    descripcion: "Acumulaste 1000 puntos",
    bgColor: "bg-orange-400",
    borderColor: "border-orange-200",
    iconType: "fire",
  },
  {
    id: "master-code",
    nombre: "Master Code",
    descripcion: "Dominaste 5 desafíos de programación",
    bgColor: "bg-purple-400",
    borderColor: "border-purple-200",
    iconType: "zap",
  },
];

function readStore(): Set<BadgeId> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw) as BadgeId[]) : new Set();
  } catch {
    return new Set();
  }
}

function writeStore(ids: Set<BadgeId>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // private mode or quota error — ignore
  }
}

export function getUnlockedIds(): BadgeId[] {
  return [...readStore()];
}

export function isUnlocked(id: BadgeId): boolean {
  return readStore().has(id);
}

/** Returns true if the badge was newly unlocked this call. */
export function unlockBadge(id: BadgeId): boolean {
  const store = readStore();
  if (store.has(id)) return false;
  store.add(id);
  writeStore(store);
  return true;
}
