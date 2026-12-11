import { Church, MapPin, CalendarHeart } from "lucide-react";
import type { MatchReason } from "@/server/queries";

const REASON_LABEL: Record<MatchReason, { label: string; Icon: typeof Church }> = {
  denomination: { label: "Спільна конфесія", Icon: Church },
  city: { label: "Те саме місто", Icon: MapPin },
  age: { label: "Близький вік", Icon: CalendarHeart },
};

interface MatchChipsProps {
  reasons: MatchReason[];
}

/**
 * Surfaces why this profile was ranked here — eHarmony's "See what connects
 * you" pattern (docs/research/_summary.md) applied to our own hard-filter
 * score, which otherwise never reached the UI.
 */
export function MatchChips({ reasons }: MatchChipsProps) {
  if (reasons.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {reasons.map((reason) => {
        const { label, Icon } = REASON_LABEL[reason];
        return (
          <span
            key={reason}
            className="inline-flex items-center gap-1 rounded-full bg-sage/12 px-2.5 py-1 text-xs font-medium text-sage-deep"
          >
            <Icon className="h-3 w-3" strokeWidth={2} />
            {label}
          </span>
        );
      })}
    </div>
  );
}
