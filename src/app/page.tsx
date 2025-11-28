"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Infinity, Sparkles } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { agents } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";

export default function Home() {
  const router = useRouter();
  const { agentId, hydrated, login } = useAgentSession();
  const primaryAgent = agents[0];
  const [emailInput, setEmailInput] = useState<string>(primaryAgent.email);
  const [passwordInput, setPasswordInput] = useState<string>("••••••••");

  useEffect(() => {
    if (!hydrated) return;
    if (agentId) {
      router.replace("/dashboard");
      return;
    }
    setEmailInput(primaryAgent.email);
  }, [agentId, hydrated, primaryAgent.email, router]);

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(primaryAgent.id);
    router.push("/dashboard");
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="grid-mask" />
      <div className="pointer-events-none absolute inset-x-0 top-[-10%] mx-auto h-64 w-[720px] rounded-full bg-[#22d3ee]/25 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[-20%] mx-auto h-72 w-[520px] rounded-full bg-[#4f46e5]/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 pb-12 pt-10">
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
          <Badge variant="outline" className="border-border/60">
            Access
          </Badge>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <Card className="border-border/70">
            <CardHeader className="space-y-3">
              <Badge variant="glow" className="w-fit">
                <Sparkles className="h-3.5 w-3.5 text-[#22d3ee]" />
                Agent login
              </Badge>
              <CardTitle className="text-2xl">Sign in to the console</CardTitle>
              <CardDescription>
                Use the placeholder credentials below to sign in as a sales agent. Session is stored
                locally so you land on the dashboard next time.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Email</label>
                  <Input
                    value={emailInput}
                    onChange={(event) => setEmailInput(event.target.value)}
                    placeholder="agent@quantumquarz.ai"
                    className="bg-card/60"
                    type="email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Password</label>
                  <Input
                    value={passwordInput}
                    onChange={(event) => setPasswordInput(event.target.value)}
                    placeholder="••••••••"
                    className="bg-card/60"
                    type="password"
                  />
                </div>
                <Button type="submit" className="group w-full justify-center">
                  Continue to dashboard
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
