export default function PillSelect({ label, icon, value, onChange, children }: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative flex h-11 items-center rounded-full bg-avera-linen focus-within:ring-2 focus-within:ring-avera-ink md:h-[52px]">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-full max-w-[190px] cursor-pointer appearance-none truncate rounded-full bg-transparent pl-5 pr-14 text-sm outline-none md:pl-6 md:pr-16"
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-avera-cream md:h-10 md:w-10">{icon}</span>
    </label>
  );
}
