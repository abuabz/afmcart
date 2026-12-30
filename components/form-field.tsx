import { cn } from "@/lib/utils";

const FIELD = "w-full rounded-2xl bg-avera-cream px-4 text-base text-avera-ink outline-none ring-1 ring-neutral-300 transition-shadow placeholder:text-neutral-500 focus:ring-2 focus:ring-avera-ink";

type Props = { id: string; label: string; hint?: React.ReactNode; className?: string };

function Label({ id, label, hint, className, children }: Props & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      {children}
      {hint && <p aria-live="polite" className="mt-1.5 text-xs leading-relaxed text-neutral-600">{hint}</p>}
    </div>
  );
}

export function TextField({ id, label, hint, className, ...input }: Props & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  return <Label id={id} label={label} hint={hint} className={className}><input id={id} {...input} className={cn(FIELD, "h-[52px]")} /></Label>;
}

export function TextArea({ id, label, hint, className, ...input }: Props & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return <Label id={id} label={label} hint={hint} className={className}><textarea id={id} {...input} className={cn(FIELD, "resize-none py-3.5")} /></Label>;
}
