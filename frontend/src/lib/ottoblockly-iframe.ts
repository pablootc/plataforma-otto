export const OTTOBLOCKLY_EMBED_SRC = "/ottoblockly/index.html?embed=1";

type OttoEmbedWindow = Window & {
  OttoEmbed?: {
    resize?: () => void;
    hideLoading?: () => void;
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
    timer = setTimeout(() => resizeOttoBlocklyIframe(iframe), 150);
  });
  ro.observe(container);
  return () => {
    if (timer) clearTimeout(timer);
    ro.disconnect();
  };
}
