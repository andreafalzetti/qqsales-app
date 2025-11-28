"use client";

import { useEffect, useMemo } from "react";
import { ClipboardList, Infinity, LineChart, LogOut, ShieldCheck, Users } from "lucide-react";
import { useRouter } from "next/navigation";

import { MetricTile } from "@/components/dashboard/metric-tile";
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
import { agents, projects, teamMetrics } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";
import { useMemberships } from "@/hooks/use-memberships";

export default function DashboardPage() {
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

  const agentTeamMetrics = teamMetrics[selectedAgent.team];

  const joinedProjects = projects.filter((project) =>
    (memberships[selectedAgent.id] ?? []).includes(project.id),
  );
  const availableProjects = projects.filter(
    (project) => !(memberships[selectedAgent.id] ?? []).includes(project.id),
  );

  const handleJoin = (projectId: string) => {
    joinProject(selectedAgent.id, projectId);
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Hydrating dashboard…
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
              <p className="text-sm text-muted-foreground">Sales-as-a-Service console</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
              Home
            </Button>
            <Button variant="ghost" size="sm" onClick={() => router.push("/projects")}>
              Projects
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="space-y-10">
          <Card className="border-border/70">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <Badge variant="glow" className="w-fit">
                  Agent dashboard
                </Badge>
                <CardTitle className="text-2xl">Welcome back, {selectedAgent.name}</CardTitle>
                <CardDescription>
                  {selectedAgent.role} · Team {selectedAgent.team} · {selectedAgent.email}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-4">
                <MetricTile
                  icon={LineChart}
                  label="Pipeline"
                  value={agentTeamMetrics.pipeline}
                  accent="from-[#22d3ee] via-[#14b8a6] to-[#0ea5e9]"
                />
                <MetricTile
                  icon={ShieldCheck}
                  label="Conversion"
                  value={agentTeamMetrics.conversion}
                  accent="from-[#14b8a6] via-[#22d3ee] to-[#22d3ee]"
                />
                <MetricTile
                  icon={Users}
                  label="Velocity"
                  value={agentTeamMetrics.velocity}
                  accent="from-[#818cf8] via-[#22d3ee] to-[#14b8a6]"
                />
                <MetricTile
                  icon={ClipboardList}
                  label="Expansion"
                  value={agentTeamMetrics.expansion}
                  accent="from-[#22d3ee] via-[#4f46e5] to-[#14b8a6]"
                />
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-muted/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Projects joined</p>
                  <p className="text-lg font-semibold text-foreground">
                    {joinedProjects.length} / {projects.length} available
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-border/60 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                  Onboarding state is saved locally for this session.
                </div>
              </div>
            </CardContent>
          </Card>

          <section className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Projects by membership
                </p>
                <h2 className="text-2xl font-semibold">Joined vs. available</h2>
              </div>
              <Button variant="outline" className="border-border/70 text-sm">
                Export roster
              </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <ProjectColumn
                title="Joined"
                projects={joinedProjects}
                emptyCopy="This agent has not joined any projects yet."
                ctaLabel="View playbooks"
              />
              <ProjectColumn
                title="Available"
                projects={availableProjects}
                emptyCopy="All projects joined."
                action={(projectId) => handleJoin(projectId)}
                ctaLabel="Join project"
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
