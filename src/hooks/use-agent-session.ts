"use client";

import { useEffect, useState } from "react";

import { agents } from "@/data/mock";

const STORAGE_KEY = "pv-agent-id";

export function useAgentSession() {
  const [agentId, setAgentId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (stored && agents.some((agent) => agent.id === stored)) {
      setAgentId(stored);
    }
    setHydrated(true);
  }, []);

  const login = (id: string) => {
    setAgentId(id);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, id);
    }
  };

  const logout = () => {
    setAgentId(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return { agentId, hydrated, login, logout };
}
