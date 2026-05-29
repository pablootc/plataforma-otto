export const OTTOBLOCKLY_EMBED_SRC = "/ottoblockly/index.html?embed=1";

type OttoEmbedWindow = Window & {
  OttoEmbed?: {
    resize?: () => void;
    hideLoading?: () => void;
    terminateDrag?: () => void;
  };
  Blockly?: {
    terminateDrag_?: () => void;
  };
};

export function resizeOttoBlocklyIframe(iframe: HTMLIFrameElement | null): void {
  if (!iframe?.contentWindow) return;
  const win = iframe.contentWindow as OttoEmbedWindow;
  try {
    win.OttoEmbed?.resize?.();
  } catch {
    // cross-origin or not ready
  }
}

export function terminateOttoBlocklyDrag(iframe: HTMLIFrameElement | null): void {
  if (!iframe?.contentWindow) return;
  const win = iframe.contentWindow as OttoEmbedWindow;
  try {
    win.OttoEmbed?.terminateDrag?.();
    win.Blockly?.terminateDrag_?.();
  } catch {
    // cross-origin or not ready
  }
}

export function scheduleOttoBlocklyResize(iframe: HTMLIFrameElement | null): void {
  const delays = [0, 100, 300, 600, 1000];
  for (const ms of delays) {
    setTimeout(() => resizeOttoBlocklyIframe(iframe), ms);
  }
}

export function bindOttoBlocklyResizeObserver(
  container: HTMLElement | null,
  iframe: HTMLIFrameElement | null,
): () => void {
  if (!container || typeof ResizeObserver === "undefined") {
    return () => {};
  }
  let timer: ReturnType<typeof setTimeout> | null = null;
  const ro = new ResizeObserver(() => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => resizeOttoBlocklyIframe(iframe), 200);
  });
  ro.observe(container);
  return () => {
    if (timer) clearTimeout(timer);
    ro.disconnect();
  };
}

function isPointerInsideIframe(
  iframe: HTMLIFrameElement,
  event: MouseEvent | PointerEvent,
): boolean {
  const rect = iframe.getBoundingClientRect();
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
}

export function bindOttoBlocklyDragSafety(iframe: HTMLIFrameElement | null): () => void {
  const onPointerUp = (event: MouseEvent | PointerEvent) => {
    if (!iframe) return;
    if (isPointerInsideIframe(iframe, event)) return;
    setTimeout(() => terminateOttoBlocklyDrag(iframe), 0);
  };
  window.addEventListener("mouseup", onPointerUp);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  return () => {
    window.removeEventListener("mouseup", onPointerUp);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
  };
}
