import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

// The store has no review data yet, so the stars stay unfilled instead of showing an invented score.
export default function RatingStars({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Not rated yet" className="flex shrink-0 gap-px">
      {Array.from({ length: 5 }, (_, index) => <Star key={index} className={cn("h-3 w-3", className)} strokeWidth={1.75} />)}
    </span>
  );
}
