"use client";

import { useEffect, useMemo } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  ChevronRight,
  Folder,
  Inbox,
  LogOut,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";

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
import { agents, projects, quickLinks, teamMetrics } from "@/data/mock";
import type { QuickLink } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";
import { useMemberships } from "@/hooks/use-memberships";

const iconMap = {
  calendar: Calendar,
  inbox: Inbox,
  chart: BarChart3,
  users: Users,
  folder: Folder,
  settings: Zap,
  help: Zap,
  book: BookOpen,
};

function QuickLinkCard({ link }: { link: QuickLink }) {
  const Icon = iconMap[link.icon];
  return (
    <a
      href={link.url}
      className="group flex items-center gap-3 rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{link.title}</p>
        <p className="text-xs text-muted-foreground">{link.description}</p>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { agentId, hydrated, logout } = useAgentSession();
  const { memberships } = useMemberships();

  useEffect(() => {
    if (hydrated && !agentId) {
      router.replace("/");
    }
  }, [agentId, hydrated, router]);

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === agentId) ?? agents[0],
    [agentId]
  );

  const agentTeamMetrics = teamMetrics[selectedAgent.team];
  const agentMetrics = selectedAgent.metrics;

  const joinedProjects = projects.filter((project) =>
    (memberships[selectedAgent.id] ?? []).includes(project.id)
  );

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
          {/* Welcome Section */}
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}, {selectedAgent.name.split(" ")[0]}
            </h1>
            <p className="text-muted-foreground">
              {selectedAgent.role} · Team {selectedAgent.team}
            </p>
          </div>

          {/* Quick Links */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground">Quick Links</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {quickLinks.map((link) => (
                <QuickLinkCard key={link.id} link={link} />
              ))}
            </div>
          </section>

          {/* Your Performance */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground">Your Performance</h2>
              <Badge variant="outline">This Quarter</Badge>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Revenue</p>
                      <p className="text-2xl font-semibold tracking-tight">{agentMetrics.revenue}</p>
                      <p className="text-xs text-muted-foreground">of {agentMetrics.quota} quota</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Quota attainment</span>
                      <span className="font-medium">{agentMetrics.quotaAttainment}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-green-500"
                        style={{ width: `${Math.min(agentMetrics.quotaAttainment, 100)}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Deals Won</p>
                      <p className="text-2xl font-semibold tracking-tight">{agentMetrics.dealsWon}</p>
                      <p className="text-xs text-muted-foreground">{agentMetrics.dealsInProgress} in progress</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                      <Trophy className="h-5 w-5 text-blue-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Win Rate</p>
                      <p className="text-2xl font-semibold tracking-tight">{agentMetrics.winRate}%</p>
                      <p className="text-xs text-muted-foreground">Avg deal {agentMetrics.avgDealSize}</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/10">
                      <Target className="h-5 w-5 text-purple-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Activities</p>
                      <p className="text-2xl font-semibold tracking-tight">{agentMetrics.activitiesThisWeek}</p>
                      <p className="text-xs text-muted-foreground">This week</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10">
                      <Zap className="h-5 w-5 text-orange-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Team Performance */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground">Team {selectedAgent.team} Performance</h2>
              <Badge variant="outline">Live</Badge>
            </div>
            <Card>
              <CardContent className="pt-4">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Pipeline</p>
                    <p className="text-xl font-semibold tracking-tight">{agentTeamMetrics.pipeline}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Conversion Rate</p>
                    <p className="text-xl font-semibold tracking-tight">{agentTeamMetrics.conversion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Cycle</p>
                    <p className="text-xl font-semibold tracking-tight">{agentTeamMetrics.velocity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Net Revenue Retention</p>
                    <p className="text-xl font-semibold tracking-tight">{agentTeamMetrics.expansion}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Active Projects */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground">Your Projects</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/projects")}
                className="gap-1 text-xs"
              >
                View all
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
            {joinedProjects.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                  <Folder className="mb-3 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No projects joined yet</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => router.push("/projects")}
                  >
                    Browse Projects
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {joinedProjects.slice(0, 3).map((project) => (
                  <Card
                    key={project.id}
                    className="cursor-pointer transition-colors hover:bg-muted/50"
                    onClick={() => router.push(`/projects/${project.id}`)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-sm font-medium">{project.name}</CardTitle>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <CardDescription className="text-xs">{project.partner}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex gap-1.5">
                        <Badge>{project.status}</Badge>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
