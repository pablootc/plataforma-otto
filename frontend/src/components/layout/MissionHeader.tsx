import type { ReactNode } from "react";

export function MissionHeader({
  title,
  description,
  aside,
}: {
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6 md:gap-8 relative overflow-hidden">
      <div className="relative z-10 min-w-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-[var(--font-outfit)] mb-2 sm:mb-3 tracking-tighter text-utem-dark leading-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-500 font-medium max-w-lg leading-relaxed">
          {description}
        </p>
      </div>
      {aside && <div className="relative z-10 shrink-0 w-full md:w-auto">{aside}</div>}
      <div
        className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-utem-innova/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
        aria-hidden
      />
    </section>
  );
}
