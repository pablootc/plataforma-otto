"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  onScan: (kitId: string) => void;
  disabled?: boolean;
};

export function KitScanner({ onScan, disabled }: Props) {
  const [manualId, setManualId] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopCamera = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setScanError("");
    stopCamera();

    if (!navigator.mediaDevices?.getUserMedia) {
      setScanError("Tu navegador no soporta cámara. Usa ingreso manual.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setScanning(true);

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });

      const video = videoRef.current;
      if (!video) return;
      video.srcObject = stream;
      await video.play();

      const BarcodeDetectorCtor = (
        window as Window & {
          BarcodeDetector?: new (opts: { formats: string[] }) => {
            detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue: string }>>;
          };
        }
      ).BarcodeDetector;

      if (!BarcodeDetectorCtor) {
        setScanError("Escaneo automático no disponible. Apunta la cámara y escribe el ID manualmente.");
        return;
      }

      const detector = new BarcodeDetectorCtor({
        formats: ["qr_code", "code_128", "code_39", "ean_13"],
      });

      const tick = async () => {
        if (!videoRef.current || !streamRef.current) return;
        try {
          const codes = await detector.detect(videoRef.current);
          const raw = codes[0]?.rawValue?.trim();
          if (raw) {
            onScan(raw.toUpperCase());
            stopCamera();
            return;
          }
        } catch {
          // ignore frame errors
        }
        rafRef.current = requestAnimationFrame(() => {
          void tick();
        });
      };

      rafRef.current = requestAnimationFrame(() => {
        void tick();
      });
    } catch {
      setScanError("No se pudo abrir la cámara. Usa ingreso manual.");
      stopCamera();
    }
  };

  const submitManual = () => {
    const kitId = manualId.trim().toUpperCase();
    if (!kitId) return;
    onScan(kitId);
    setManualId("");
  };

  return (
    <div className="space-y-4">
      {scanning && (
        <video
          ref={videoRef}
          className="w-full rounded-2xl bg-black aspect-video object-cover"
          playsInline
          muted
        />
      )}

      {!scanning ? (
        <button
          type="button"
          disabled={disabled}
          onClick={() => void startCamera()}
          className="w-full bg-utem-green text-white font-black text-lg py-4 rounded-2xl shadow-lg disabled:opacity-50 min-h-[52px]"
        >
          Escanear con cámara
        </button>
      ) : (
        <button
          type="button"
          onClick={stopCamera}
          className="w-full bg-gray-400 text-white font-bold py-3 rounded-2xl"
        >
          Cerrar cámara
        </button>
      )}

      {scanError && (
        <p className="text-sm font-bold text-amber-700 bg-amber-50 p-3 rounded-xl">{scanError}</p>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          value={manualId}
          onChange={(e) => setManualId(e.target.value.toUpperCase())}
          placeholder="OTTO-0001"
          disabled={disabled}
          className="flex-1 bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-4 py-3 font-mono font-black outline-none disabled:opacity-50"
        />
        <button
          type="button"
          disabled={disabled || !manualId.trim()}
          onClick={submitManual}
          className="bg-utem-innova text-white font-bold px-5 py-3 rounded-2xl disabled:opacity-50 shrink-0"
        >
          OK
        </button>
      </div>
    </div>
  );
}
