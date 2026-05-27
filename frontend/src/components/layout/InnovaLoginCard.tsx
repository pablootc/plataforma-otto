"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type InnovaLoginCardProps = {
  backHref: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export function InnovaLoginCard({
  backHref,
  title,
  description,
  children,
  footer,
}: InnovaLoginCardProps) {
  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center px-4 py-6 sm:p-6 relative overflow-x-hidden overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="absolute top-[-100px] right-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-utem-innova/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-[-100px] left-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-utem-green/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />

      <div className="w-full max-w-2xl mx-auto relative z-10 flex flex-col gap-4 sm:gap-6">
        <Link
          href={backHref}
          className="self-start bg-white text-utem-dark font-bold px-4 py-3 sm:px-6 sm:py-3 rounded-full shadow-md hover:-translate-x-1 transition-transform inline-flex items-center gap-2 min-h-[48px] text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-innova focus-visible:ring-offset-2"
        >
          <span className="text-xl leading-none" aria-hidden>
            ←
          </span>
          Atrás
        </Link>

        <main className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] shadow-2xl p-6 sm:p-10 md:p-16 w-full text-center border-4 border-utem-innova/10">
          <div className="w-28 h-20 sm:w-32 sm:h-24 bg-utem-innova mx-auto rounded-2xl sm:rounded-3xl border-b-4 border-utem-dark flex justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-dark rounded-full animate-pulse" />
            </div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-dark rounded-full animate-pulse" />
            </div>
          </div>

          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-black text-utem-dark mb-3 sm:mb-4 drop-shadow-sm leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-utem-dark/70 font-medium mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed">
            {description}
          </p>

          {children}

          {footer && (
            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-utem-dark/10">
              {footer}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export const innovaInputClass =
  "w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-4 sm:px-8 py-4 sm:py-5 min-h-[52px] text-base sm:text-lg font-semibold text-utem-dark outline-none transition-colors";

export const innovaSubmitClass =
  "w-full bg-utem-innova text-white font-black text-lg sm:text-2xl px-6 sm:px-8 py-4 sm:py-5 min-h-[52px] rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-utem-innova/90 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]";
