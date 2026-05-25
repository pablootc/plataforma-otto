"use client";

const OTTOBLOCKLY_SRC = "/ottoblockly/index.html";

export default function CodigoPage() {
  return (
    <div className="w-full h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-utem-innova/5 to-utem-green/5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-utem-dark uppercase tracking-tight">
              Zona de Código
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">
              Programación Visual con OttoBlockly
            </p>
          </div>
        </div>
      </div>

      {/* OttoBlockly Container */}
      <div className="flex-1 overflow-hidden">
        <iframe
          title="OttoBlockly - Zona de Código"
          src={OTTOBLOCKLY_SRC}
          className="w-full h-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-downloads allow-modals"
        />
      </div>
    </div>
  );
}
