"use client";

import { useState } from "react";

const FOLLETO_SRC = "/recursos/MPR_triptico_progr_ver2.pdf";
const OTTOBLOCKLY_SRC = "/ottoblockly/index.html";

export default function ArmadoPage() {
  const [activeTab, setActiveTab] = useState<"guia" | "codigo">("guia");

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 pb-4 sm:pb-10 pt-2 sm:pt-0">
      {/* Tabs Navigation */}
      <div className="flex gap-2 sm:gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("guia")}
          className={`pb-4 px-4 sm:px-6 font-bold text-lg transition-all ${
            activeTab === "guia"
              ? "text-utem-innova border-b-4 border-utem-innova"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          📖 Guía de Armado
        </button>
        <button
          onClick={() => setActiveTab("codigo")}
          className={`pb-4 px-4 sm:px-6 font-bold text-lg transition-all ${
            activeTab === "codigo"
              ? "text-utem-green border-b-4 border-utem-green"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          💻 Zona de Código
        </button>
      </div>

      {/* Guía de Armado Tab */}
      {activeTab === "guia" && (
        <div className="space-y-4">
          <embed
            src={FOLLETO_SRC}
            type="application/pdf"
            className="w-full min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh] rounded-xl sm:rounded-2xl border border-gray-200 bg-gray-50 shadow-sm"
          />
          <p className="text-center text-sm text-gray-500 font-medium px-2">
            ¿No se ve el folleto?{" "}
            <a
              href={FOLLETO_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="text-utem-innova font-bold underline underline-offset-2"
            >
              Abrir PDF en otra pestaña
            </a>
          </p>
        </div>
      )}

      {/* Zona de Código Tab */}
      {activeTab === "codigo" && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-700">
              <strong>💡 Nota:</strong> OttoBlockly se está cargando. Este es el editor visual para programar tu robot OTTO.
            </p>
          </div>
          <iframe
            src={OTTOBLOCKLY_SRC}
            title="OttoBlockly - Editor de Código Visual"
            className="w-full min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh] rounded-xl sm:rounded-2xl border border-gray-200 bg-white shadow-sm"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-pointer-lock"
          />
        </div>
      )}
    </div>
  );
}
