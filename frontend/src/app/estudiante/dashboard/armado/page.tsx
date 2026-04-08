const FOLLETO_SRC = "/recursos/MPR_triptico_progr_ver2.pdf";

export default function ArmadoPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <iframe
        title="Folleto Mi Primer Robot"
        src={FOLLETO_SRC}
        className="w-full min-h-[75vh] rounded-2xl border border-gray-200 bg-gray-50 shadow-sm"
      />
    </div>
  );
}
