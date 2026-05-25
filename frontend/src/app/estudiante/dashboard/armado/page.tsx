"use client";
import { useState } from "react";

const FOLLETO_SRC = "/recursos/MPR_triptico_progr_ver2.pdf";
const OTTOBLOCKLY_SRC = "/ottoblockly/index.html";

export default function ArmadoPage() {
  const [activeTab, setActiveTab] = useState<"guia" | "codigo">("guia");

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 pb-4 sm:pb-10 pt-2 sm:pt-0">
      {/* Tabs Navigation */}
      <div className="flex gap-2 mb-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("guia")}
          className={`px-4 py-2 font-medium text-sm sm:text-base transition-colors ${
            activeTab === "guia"
              ? "text-utem-innova border-b-2 border-utem-innova"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          📖 Guía de Armado
        </button>
        <button
          onClick={() => setActiveTab("codigo")}
          className={`px-4 py-2 font-medium text-sm sm:text-base transition-colors ${
            activeTab === "codigo"
              ? "text-utem-innova border-b-2 border-utem-innova"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          💻 Zona de Código
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "guia" && (
        <div>
          <embed
            title="Folleto Mi Primer Robot"
            src={FOLLETO_SRC}
            type="application/pdf"
            className="w-full min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh] rounded-xl sm:rounded-2xl border border-gray-200 bg-gray-50 shadow-sm"
          />
          <p className="mt-4 text-center text-sm text-gray-500 font-medium px-2">
            ¿No se ve el folleto?{" "}
            <a
              href={FOLLETO_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="text-utem-innova font-bold underline underline-offset-2 min-h-[44px] inline-flex items-center justify-center"
            >
              Abrir PDF en otra pestaña
            </a>
          </p>
        </div>
      )}

      {activeTab === "codigo" && (
        <iframe
          title="OttoBlockly - Zona de Código"
          src={OTTOBLOCKLY_SRC}
          className="w-full min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh] rounded-xl sm:rounded-2xl border border-gray-200 bg-white shadow-sm"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        />
      )}
    </div>
  );
}
