"use client";

import type React from "react";
import { useEffect, useMemo } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FolderOpen,
  LogOut,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { ProjectColumn } from "@/components/dashboard/project-column";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { agents, projects } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";
import { useMemberships } from "@/hooks/use-memberships";

export default function ProjectsPage() {
  const router = useRouter();
  const { agentId, hydrated, logout } = useAgentSession();
  const { memberships, joinProject } = useMemberships();

  useEffect(() => {
    if (hydrated && !agentId) {
      router.replace("/");
    }
  }, [agentId, hydrated, router]);

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === agentId) ?? agents[0],
    [agentId],
  );

  const joinedProjects = projects.filter((project) =>
    (memberships[selectedAgent.id] ?? []).includes(project.id),
  );
  const availableProjects = projects.filter(
    (project) => !(memberships[selectedAgent.id] ?? []).includes(project.id),
  );

  const handleJoin = (projectId: string) => {
    joinProject(selectedAgent.id, projectId);
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="grid-mask" />

      <div className="relative mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-12 pt-6">
        <header className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background">
                <span className="text-sm font-bold">QQ</span>
              </div>
              <span className="text-sm font-medium">Quantum Quarz</span>
            </div>
            <nav className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                Dashboard
              </Button>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={logout} className="gap-1.5">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="space-y-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Join and manage partner projects
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <SummaryTile
              icon={Users}
              label="Joined"
              value={joinedProjects.length.toString()}
            />
            <SummaryTile
              icon={FolderOpen}
              label="Available"
              value={availableProjects.length.toString()}
            />
            <SummaryTile
              icon={CheckCircle2}
              label="Completed"
              value={joinedProjects.filter((p) => p.onboarding === "Complete").length.toString()}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ProjectColumn
              title="Joined Projects"
              projects={joinedProjects}
              emptyCopy="No projects joined yet."
              ctaLabel="View"
              isJoinedList
            />
            <ProjectColumn
              title="Available Projects"
              projects={availableProjects}
              emptyCopy="All projects joined."
              action={(projectId) => handleJoin(projectId)}
              ctaLabel="Join"
            />
          </div>

          <div>
            <h2 className="mb-4 text-lg font-medium">All Projects</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {projects.map((project) => {
                const isJoined = (memberships[selectedAgent.id] ?? []).includes(project.id);
                return (
                  <Card key={project.id}>
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <CardTitle className="truncate text-sm font-medium">
                            {project.name}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {project.partner}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1.5">
                          <Badge>{project.acv}</Badge>
                          <Badge>{project.status}</Badge>
                        </div>
                        {isJoined ? (
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                            Joined
                          </div>
                        ) : (
                          <Button size="sm" onClick={() => handleJoin(project.id)}>
                            Join
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

type SummaryTileProps = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
};

function SummaryTile({ icon: Icon, label, value }: SummaryTileProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-sm">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
    </div>
  );
}
