import type React from "react";

type MetricTileProps = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  accent: string;
};

export function MetricTile({ icon: Icon, label, value, accent }: MetricTileProps) {
  return (
    <div className="rounded-2xl border border-border/70 bg-muted/60 p-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-white`}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2 text-xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
