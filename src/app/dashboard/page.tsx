"use client";

import { useEffect, useMemo } from "react";
import { Activity, LogOut, TrendingUp, Users, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

import { MetricTile } from "@/components/dashboard/metric-tile";
import { ProjectColumn } from "@/components/dashboard/project-column";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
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
              <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
                Home
              </Button>
              <Button variant="ghost" size="sm" onClick={() => router.push("/projects")}>
                Projects
              </Button>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="space-y-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back, {selectedAgent.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {selectedAgent.role} · Team {selectedAgent.team}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricTile
              icon={TrendingUp}
              label="Pipeline"
              value={agentTeamMetrics.pipeline}
            />
            <MetricTile
              icon={Activity}
              label="Conversion"
              value={agentTeamMetrics.conversion}
            />
            <MetricTile
              icon={Zap}
              label="Velocity"
              value={agentTeamMetrics.velocity}
            />
            <MetricTile
              icon={Users}
              label="Expansion"
              value={agentTeamMetrics.expansion}
            />
          </div>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-medium">Projects Overview</CardTitle>
                  <CardDescription>
                    {joinedProjects.length} of {projects.length} projects joined
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </CardHeader>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <ProjectColumn
              title="Joined Projects"
              projects={joinedProjects}
              emptyCopy="No projects joined yet."
              ctaLabel="View"
            />
            <ProjectColumn
              title="Available Projects"
              projects={availableProjects}
              emptyCopy="All projects joined."
              action={(projectId) => handleJoin(projectId)}
              ctaLabel="Join"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
