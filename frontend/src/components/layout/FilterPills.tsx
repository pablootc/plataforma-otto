"use client";

export type FilterPillOption<T extends string> = {
  id: T;
  label: string;
};

type FilterPillsProps<T extends string> = {
  options: FilterPillOption<T>[];
  value: T;
  onChange: (id: T) => void;
  activeVariant?: "dark" | "innova";
  className?: string;
};

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  activeVariant = "dark",
  className = "",
}: FilterPillsProps<T>) {
  const activeClass =
    activeVariant === "innova"
      ? "bg-utem-innova text-white"
      : "bg-utem-dark text-white";

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
            value === opt.id
              ? activeClass
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
