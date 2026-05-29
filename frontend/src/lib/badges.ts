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

const STORAGE_PREFIX = "otto_badges_v1";
const KIT_ID_KEY = "otto_kit_id";

const VALID_BADGE_IDS = new Set<string>([
  "manual-abierto",
  "primer-codigo",
  "constructor",
  "perfeccionista",
  "pionero",
  "racha-fuego",
  "master-code",
]);

function normalizeKitId(kitId: string): string {
  return kitId.trim().toUpperCase();
}

function storageKey(kitId: string): string {
  return `${STORAGE_PREFIX}_${normalizeKitId(kitId)}`;
}

export function getSessionKitId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(KIT_ID_KEY);
  } catch {
    return null;
  }
}

export function setSessionKitId(kitId: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(KIT_ID_KEY, normalizeKitId(kitId));
  } catch {
    // ignore
  }
}

export function clearSessionKitId(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(KIT_ID_KEY);
  } catch {
    // ignore
  }
}

function readStore(kitId: string): Set<BadgeId> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(storageKey(kitId));
    if (!raw) return new Set();
    const ids = (JSON.parse(raw) as string[]).filter((id): id is BadgeId => VALID_BADGE_IDS.has(id));
    return new Set(ids);
  } catch {
    return new Set();
  }
}

function writeStore(kitId: string, ids: Set<BadgeId>): void {
  try {
    localStorage.setItem(storageKey(kitId), JSON.stringify([...ids]));
  } catch {
    // private mode or quota error — ignore
  }
}

async function syncBadgeToServer(kitId: string, badgeId: BadgeId): Promise<boolean> {
  try {
    const res = await fetch("/api/estudiante/badges", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kitId: normalizeKitId(kitId), badgeId }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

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

/** Carga insignias del servidor y las fusiona en localStorage para el kit actual. */
export async function hydrateBadgesFromServer(kitId?: string): Promise<BadgeId[]> {
  const id = kitId ?? getSessionKitId();
  if (!id) return [];

  const normalized = normalizeKitId(id);
  try {
    const res = await fetch(`/api/estudiante/badges?kitId=${encodeURIComponent(normalized)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const payload = (await res.json()) as { data: { badgeIds: string[] } };
      const store = readStore(normalized);
      for (const badgeId of payload.data.badgeIds) {
        if (VALID_BADGE_IDS.has(badgeId)) store.add(badgeId as BadgeId);
      }
      writeStore(normalized, store);
    }
  } catch {
    // offline — usar cache local
  }
  return [...readStore(normalized)];
}

export function getUnlockedIds(kitId?: string): BadgeId[] {
  const id = kitId ?? getSessionKitId();
  if (!id) return [];
  return [...readStore(normalizeKitId(id))];
}

export function isUnlocked(id: BadgeId, kitId?: string): boolean {
  const sessionKit = kitId ?? getSessionKitId();
  if (!sessionKit) return false;
  return readStore(normalizeKitId(sessionKit)).has(id);
}

/** Returns true if the badge was newly unlocked this call. */
export function unlockBadge(id: BadgeId): boolean {
  const kitId = getSessionKitId();
  if (!kitId) return false;

  const normalized = normalizeKitId(kitId);
  const store = readStore(normalized);
  if (store.has(id)) return false;
  store.add(id);
  writeStore(normalized, store);
  void syncBadgeToServer(normalized, id);
  return true;
}
