const FOLLETO_SRC = "/recursos/MPR_triptico_progr_ver2.pdf";

export default function ArmadoPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 pb-4 sm:pb-10 pt-2 sm:pt-0">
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
  );
}
