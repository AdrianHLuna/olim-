import type { LucideIcon } from "lucide-react";

interface IconCardListProps {
  items: string[];
  icon: LucideIcon;
}

/** Convierte listas con viñetas en una grilla de tarjetas con ícono contextual. */
export default function IconCardList({ items, icon: Icon }: IconCardListProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <div key={i} className="card-halo flex items-start gap-3 p-4">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-ink">{item}</p>
        </div>
      ))}
    </div>
  );
}
