"use client";

import type React from "react";
import { useEffect, useMemo } from "react";
import {
  ArrowLeft,
  Infinity,
  Layers,
  Map,
  ShieldCheck,
  Sparkles,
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
        Loading projects…
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="grid-mask" />
      <div className="pointer-events-none absolute inset-x-0 top-[-10%] mx-auto h-64 w-[720px] rounded-full bg-[#22d3ee]/25 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[-20%] mx-auto h-72 w-[520px] rounded-full bg-[#4f46e5]/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-16 pt-10">
        <header className="flex items-center justify-between rounded-2xl border border-border/70 bg-gradient-to-r from-muted/70 to-card/70 px-5 py-4 shadow-[0_10px_50px_-30px_rgba(0,0,0,0.75)] backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 shadow-inner shadow-black/40">
              <Infinity className="h-5 w-5 text-[#22d3ee]" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Quantum Quarz
              </p>
              <p className="text-sm text-muted-foreground">Project catalog</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
              <ArrowLeft className="mr-1 h-4 w-4" />
              Dashboard
            </Button>
            <Button variant="outline" size="sm" onClick={() => router.push("/")}>
              Home
            </Button>
            <Button variant="outline" size="sm" onClick={logout} className="gap-2">
              Logout
            </Button>
          </div>
        </header>

        <main className="space-y-10">
          <Card className="border-border/70">
            <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <Badge variant="glow" className="w-fit">
                  <Sparkles className="h-3.5 w-3.5 text-[#22d3ee]" />
                  Projects
                </Badge>
                <CardTitle className="text-2xl">Select, join, and manage projects</CardTitle>
                <CardDescription>
                  Join partner-led sales plays and track onboarding status. Changes are stored
                  locally so you can hop back to the dashboard without losing context.
                </CardDescription>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-muted/60 px-4 py-3">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    You are signed in as
                  </p>
                  <p className="text-sm font-semibold text-foreground">{selectedAgent.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedAgent.role} · {selectedAgent.email}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-3">
                <SummaryTile
                  icon={Users}
                  label="Joined"
                  value={`${joinedProjects.length} projects`}
                  hint="You have access to these plays."
                />
                <SummaryTile
                  icon={Map}
                  label="Available"
                  value={`${availableProjects.length} projects`}
                  hint="Ready to join and collaborate."
                />
                <SummaryTile
                  icon={ShieldCheck}
                  label="Onboarding"
                  value={`${joinedProjects.filter((p) => p.onboarding === "Complete").length} complete`}
                  hint="Across current projects."
                />
              </div>
            </CardContent>
          </Card>

          <section className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Membership
                </p>
                <h2 className="text-2xl font-semibold">Joined vs available projects</h2>
              </div>
              <Badge variant="outline" className="border-border/60">
                Live roster view
              </Badge>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <ProjectColumn
                title="Joined"
                projects={joinedProjects}
                emptyCopy="No projects joined yet."
                ctaLabel="Manage project"
              />
              <ProjectColumn
                title="Available"
                projects={availableProjects}
                emptyCopy="Everything is already joined."
                action={(projectId) => handleJoin(projectId)}
                ctaLabel="Join project"
              />
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Catalog
                </p>
                <h2 className="text-2xl font-semibold">All partner projects</h2>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
                <Layers className="h-3.5 w-3.5 text-[#22d3ee]" />
                Sorted by onboarding priority
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => {
                const isJoined = (memberships[selectedAgent.id] ?? []).includes(project.id);
                return (
                  <Card key={project.id} className="border-border/60">
                    <CardHeader className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{project.name}</CardTitle>
                          <CardDescription>{project.partner}</CardDescription>
                        </div>
                        <Badge variant="outline" className="border-border/50 text-[10px]">
                          {project.category}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="rounded-full bg-white/5 px-2 py-1">{project.acv}</span>
                        <span className="rounded-full bg-white/5 px-2 py-1">
                          Status: {project.status}
                        </span>
                        <span className="rounded-full bg-white/5 px-2 py-1">
                          Onboarding: {project.onboarding}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>{isJoined ? "You are already on this project." : "Join to access playbooks and routes."}</p>
                        <p>Members: {project.members.length || "–"}</p>
                      </div>
                      {isJoined ? (
                        <Badge variant="glow" className="text-[11px]">
                          <Sparkles className="h-3 w-3 text-[#22d3ee]" />
                          Joined
                        </Badge>
                      ) : (
                        <Button size="sm" onClick={() => handleJoin(project.id)}>
                          Join project
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

type SummaryTileProps = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  hint: string;
};

function SummaryTile({ icon: Icon, label, value, hint }: SummaryTileProps) {
  return (
    <div className="rounded-2xl border border-border/70 bg-muted/60 px-4 py-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-[#22d3ee]">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2 text-lg font-semibold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}
