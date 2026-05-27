type StatVariant = "dark" | "green" | "innova";

const variantClass: Record<StatVariant, string> = {
  dark: "bg-utem-dark text-white",
  green: "bg-utem-green text-white",
  innova: "bg-utem-innova text-white",
};

export function StatCard({
  label,
  value,
  variant = "innova",
}: {
  label: string;
  value: string;
  variant?: StatVariant;
}) {
  return (
    <article className={`rounded-[2rem] p-6 shadow-xl ${variantClass[variant]}`}>
      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/70">{label}</p>
      <p className="mt-4 font-[var(--font-outfit)] text-4xl font-black tracking-tighter">{value}</p>
    </article>
  );
}
