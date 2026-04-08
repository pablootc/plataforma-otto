#!/usr/bin/env node
/**
 * Comprueba memoria y CPU antes de arrancar next dev.
 * Si el sistema está al límite, Next + watchers pueden provocar thrashing de swap.
 */
import os from "node:os";

const total = os.totalmem();
const free = os.freemem();
const toGiB = (n) => (n / 1024 ** 3).toFixed(2);

console.log(`Memoria: ${toGiB(free)} GiB libres de ${toGiB(total)} GiB totales`);
console.log(`Núcleos lógicos: ${os.cpus().length}`);

const lowFreeBytes = 768 * 1024 * 1024;
if (free < lowFreeBytes) {
  console.warn(
    "\n[dev-health] Poca RAM libre: Next.js + IDE pueden llenar swap y congelar el equipo.\n" +
      "  - Cierra navegador/IDE pesados antes de `npm run dev`\n" +
      "  - Usa solo `npm run dev` (webpack, no `dev:turbo`)\n" +
      "  - En Linux: revisa swap (`swapon --show`) o activa zram si hace falta\n",
  );
} else {
  console.log("[dev-health] Memoria libre razonable para arrancar el dev server.\n");
}
