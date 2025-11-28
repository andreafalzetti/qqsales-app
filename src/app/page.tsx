"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { agents } from "@/data/mock";
import { useAgentSession } from "@/hooks/use-agent-session";

export default function Home() {
  const router = useRouter();
  const { agentId, hydrated, login } = useAgentSession();
  const primaryAgent = agents[0];
  const [emailInput, setEmailInput] = useState<string>(primaryAgent.email);
  const [passwordInput, setPasswordInput] = useState<string>("password");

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
    <div className="relative min-h-screen">
      <div className="grid-mask" />

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background">
              <span className="text-sm font-bold">QQ</span>
            </div>
            <span className="text-sm font-medium">Quantum Quarz</span>
          </div>
          <ThemeToggle />
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-12">
          <Card className="w-full">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Sign in</CardTitle>
              <CardDescription>
                Enter your credentials to access the dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    value={emailInput}
                    onChange={(event) => setEmailInput(event.target.value)}
                    placeholder="agent@quantumquarz.ai"
                    type="email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    value={passwordInput}
                    onChange={(event) => setPasswordInput(event.target.value)}
                    placeholder="Enter your password"
                    type="password"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Demo credentials are pre-filled. Just click continue.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
