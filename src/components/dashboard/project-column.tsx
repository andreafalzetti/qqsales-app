"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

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
  isJoinedList?: boolean;
};

export function ProjectColumn({
  title,
  projects: list,
  emptyCopy,
  action,
  ctaLabel,
  isJoinedList = false,
}: ProjectColumnProps) {
  const router = useRouter();

  const handleViewProject = (projectId: string) => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-base font-medium">{title}</CardTitle>
          <CardDescription>{list.length} projects</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="gap-1.5">
          <ChevronDown className="h-3.5 w-3.5" />
          Filter
        </Button>
      </CardHeader>
      <CardContent className="space-y-2">
        {list.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
            {emptyCopy}
          </div>
        ) : (
          list.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-medium text-foreground">{project.name}</h3>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{project.partner}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <Badge>{project.acv}</Badge>
                    <Badge>{project.status}</Badge>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {action ? (
                    <Button size="sm" onClick={() => action(project.id)}>
                      {ctaLabel}
                    </Button>
                  ) : isJoinedList ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewProject(project.id)}
                      className="gap-1"
                    >
                      {ctaLabel}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
