import { ChevronDown, ShieldCheck, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/data/mock";

type ProjectColumnProps = {
  title: string;
  projects: Project[];
  emptyCopy: string;
  action?: (projectId: string) => void;
  ctaLabel: string;
};

export function ProjectColumn({
  title,
  projects: list,
  emptyCopy,
  action,
  ctaLabel,
}: ProjectColumnProps) {
  return (
    <Card className="border-border/70">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{list.length} projects</CardDescription>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border/60 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
          <ChevronDown className="h-3.5 w-3.5" />
          Filter
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {list.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border/60 bg-muted/50 p-4 text-sm text-muted-foreground">
            {emptyCopy}
          </div>
        ) : (
          list.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-border/60 bg-muted/60 px-4 py-3 shadow-[0_10px_40px_-32px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-foreground">{project.name}</h3>
                    <Badge variant="outline" className="border-border/50 text-[10px]">
                      {project.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{project.partner}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-white/5 px-2 py-1">{project.acv}</span>
                    <span className="rounded-full bg-white/5 px-2 py-1">
                      Status: {project.status}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-1">
                      Onboarding: {project.onboarding}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {action ? (
                    <Button size="sm" onClick={() => action(project.id)}>
                      {ctaLabel}
                    </Button>
                  ) : (
                    <Badge variant="glow" className="text-[11px]">
                      <Sparkles className="h-3 w-3 text-[#22d3ee]" />
                      Joined
                    </Badge>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-[#14b8a6]" />
                    Onboarded: {project.onboarding}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
