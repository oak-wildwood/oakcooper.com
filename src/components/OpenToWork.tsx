import { AVAILABILITY } from "@/lib/resume";

/** The gold status dot and what Oak is looking for. Renders nothing once
 *  AVAILABILITY.open is false. */
export function OpenToWork({ className = "" }: { className?: string }) {
  if (!AVAILABILITY.open) return null;
  const { roles, location, terms } = AVAILABILITY;
  return (
    <p className={`flex items-baseline gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-gold"
        style={{ boxShadow: "0 0 7px rgba(232,201,140,.8)" }}
      />
      <span className="font-mono text-label font-semibold tracking-[0.1em] text-gold uppercase">
        Open to work — {roles} · {location} · {terms}
      </span>
    </p>
  );
}
