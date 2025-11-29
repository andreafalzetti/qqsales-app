"use client";

import { useEffect, useMemo } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Link2,
  LogOut,
  Presentation,
  ScrollText,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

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
import type { ProjectDocument } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";
import { useMemberships } from "@/hooks/use-memberships";

function getDocIcon(type: ProjectDocument["type"]) {
  switch (type) {
    case "pdf":
      return FileText;
    case "doc":
      return FileText;
    case "sheet":
      return FileSpreadsheet;
    case "slide":
      return Presentation;
    default:
      return FileText;
  }
}

function getLinkIcon(category: "crm" | "tool" | "external") {
  switch (category) {
    case "crm":
      return Link2;
    case "tool":
      return Link2;
    case "external":
      return ExternalLink;
    default:
      return Link2;
  }
}

export default function ProjectDetailPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;

  const { agentId, hydrated, logout } = useAgentSession();
  const { memberships } = useMemberships();

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === agentId) ?? agents[0],
    [agentId]
  );

  const project = useMemo(
    () => projects.find((p) => p.id === projectId),
    [projectId]
  );

  const isJoined = useMemo(() => {
    if (!selectedAgent || !project) return false;
    return (memberships[selectedAgent.id] ?? []).includes(project.id);
  }, [selectedAgent, project, memberships]);

  useEffect(() => {
    if (hydrated && !agentId) {
      router.replace("/");
    }
  }, [agentId, hydrated, router]);

  useEffect(() => {
    if (hydrated && project && !isJoined) {
      router.replace("/projects");
    }
  }, [hydrated, project, isJoined, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-muted-foreground">
        <p>Project not found</p>
        <Button variant="outline" onClick={() => router.push("/projects")}>
          Back to Projects
        </Button>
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
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/projects")}
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                Projects
              </Button>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="gap-1.5"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {project.name}
                </h1>
                <Badge variant="outline">{project.category}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.partner}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge>{project.acv}</Badge>
              <Badge>{project.status}</Badge>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Documents Section */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-medium">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  Documents
                </CardTitle>
                <CardDescription>
                  Sales materials and resources
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.content.documents.map((doc) => {
                  const Icon = getDocIcon(doc.type);
                  return (
                    <a
                      key={doc.id}
                      href={doc.url}
                      className="group flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">{doc.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Updated {doc.updatedAt}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            {/* Links Section */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-medium">
                  <Link2 className="h-4 w-4 text-muted-foreground" />
                  Quick Links
                </CardTitle>
                <CardDescription>CRM, tools, and resources</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.content.links.map((link) => {
                  const Icon = getLinkIcon(link.category);
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      className="group flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">{link.title}</p>
                          <p className="text-xs capitalize text-muted-foreground">
                            {link.category}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  );
                })}
              </CardContent>
            </Card>

            {/* Rules Section */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-medium">
                  <ScrollText className="h-4 w-4 text-muted-foreground" />
                  Engagement Rules
                </CardTitle>
                <CardDescription>
                  Guidelines and policies for this project
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {project.content.rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-lg border border-border bg-background p-3"
                  >
                    <p className="text-sm font-medium">{rule.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {rule.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Agreements Section */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-medium">
                  <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                  Agreements
                </CardTitle>
                <CardDescription>
                  Contracts and legal documents
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.content.agreements.map((agreement) => (
                  <div
                    key={agreement.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                  >
                    <div className="flex items-center gap-3">
                      {agreement.status === "signed" && (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                      {agreement.status === "pending" && (
                        <Clock className="h-4 w-4 text-yellow-500" />
                      )}
                      {agreement.status === "expired" && (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                      <div>
                        <p className="text-sm font-medium">{agreement.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {agreement.status === "signed" &&
                            agreement.signedAt &&
                            `Signed ${agreement.signedAt}`}
                          {agreement.status === "signed" &&
                            agreement.expiresAt &&
                            ` · Expires ${agreement.expiresAt}`}
                          {agreement.status === "pending" && "Awaiting signature"}
                          {agreement.status === "expired" && "Expired"}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        agreement.status === "signed" ? "default" : "outline"
                      }
                    >
                      {agreement.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
