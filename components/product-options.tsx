import type { ProductDetail } from "@/lib/storefront-products";
import { cn } from "@/lib/utils";

type Variation = ProductDetail["variations"][number];

const COLORS: Record<string, string> = {
  red: "#dc2626", blue: "#2563eb", green: "#16a34a", black: "#111827", white: "#ffffff",
  yellow: "#facc15", orange: "#f97316", pink: "#ec4899", purple: "#9333ea", violet: "#7c3aed",
  grey: "#9ca3af", gray: "#9ca3af", silver: "#c0c0c8", gold: "#d4af37", brown: "#92400e",
  beige: "#e7d8b8", maroon: "#7f1d1d", navy: "#1e3a8a", teal: "#0d9488", cyan: "#06b6d4",
  lime: "#84cc16", sky: "#38bdf8", skyblue: "#38bdf8", lightblue: "#7dd3fc", darkblue: "#1e3a8a",
  lightgreen: "#86efac", darkgreen: "#166534", peach: "#fdba74", cream: "#fef3c7",
  olive: "#5b5f35", mustard: "#d9a21b", rust: "#b0563a", camel: "#c19a6b", charcoal: "#36393f",
};

// A CSS colour for a colour option such as "Light Blue" or "#aabbcc", or null when it isn't recognised
function cssColor(name: string): string | null {
  const value = name.trim().toLowerCase();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(value)) return value;
  const compact = COLORS[value.replace(/[\s_-]+/g, "")];
  if (compact) return compact;
  const word = value.split(/[\s_-]+/).reverse().find((part) => COLORS[part]);
  return word ? COLORS[word] : null;
}

export default function ProductOptions({ variations, versions, picks, onChoose }: {
  variations: Variation[];
  versions: Array<{ picks: Record<string, string> }>;
  picks: Record<string, string>;
  onChoose: (variationId: string, optionId: string) => void;
}) {
  return variations.map((variation) => {
    const isColor = /colou?r/i.test(variation.M08_name);
    return (
      <fieldset key={variation._id} className="mt-5 md:mt-6">
        <legend className="text-[15px] font-semibold md:text-sm md:font-normal md:text-neutral-600">
          {variation.M08_name}<span className="font-normal text-neutral-500 md:text-neutral-600">: </span>
          <span className="font-normal text-neutral-600 md:font-semibold md:text-avera-ink">{variation.options.find((option) => option._id === picks[variation._id])?.M09_name ?? "Choose one"}</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {variation.options.map((option) => {
            const isSelected = picks[variation._id] === option._id;
            const isSold = versions.some((version) => version.picks[variation._id] === option._id);
            const swatch = isColor ? cssColor(option.M09_name) : null;
            return (
              <button
                key={option._id}
                type="button"
                aria-pressed={isSelected}
                aria-label={swatch ? option.M09_name : undefined}
                title={swatch ? option.M09_name : undefined}
                disabled={!isSold}
                onClick={() => onChoose(variation._id, option._id)}
                className={cn(
                  "transition-colors disabled:cursor-not-allowed disabled:opacity-30",
                  swatch
                    ? cn("h-10 w-10 rounded-full border-2 p-[3px] md:h-9 md:w-9", isSelected ? "border-neutral-500" : "border-transparent hover:border-neutral-300")
                    : cn(
                        "h-11 min-w-11 rounded-full px-3 text-[15px] font-medium md:h-10 md:rounded-md md:border md:px-4 md:text-sm",
                        isSelected ? "bg-avera-honey font-semibold md:border-avera-ink md:bg-[#22211d] md:text-white" : "bg-avera-linen md:border-neutral-400 md:bg-avera-cream md:hover:border-avera-ink",
                      ),
                )}
              >
                {swatch ? <span className="block h-full w-full rounded-full border border-black/15" style={{ background: swatch }} /> : option.M09_name}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  });
}
