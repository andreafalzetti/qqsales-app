"use client";

import { useEffect, useState } from "react";

import { projects } from "@/data/mock";

export type Memberships = Record<string, string[]>;

const STORAGE_KEY = "pv-memberships";

const baseMemberships: Memberships = projects.reduce((map, project) => {
  project.members.forEach((member) => {
    map[member] = map[member] ? [...map[member], project.id] : [project.id];
  });
  return map;
}, {} as Memberships);

export function useMemberships() {
  const [memberships, setMemberships] = useState<Memberships>(baseMemberships);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
      if (stored) {
        const parsed = JSON.parse(stored) as Memberships;
        setMemberships({ ...baseMemberships, ...parsed });
      }
    } catch {
      setMemberships(baseMemberships);
    } finally {
      setReady(true);
    }
  }, []);

  const joinProject = (agentId: string, projectId: string) => {
    setMemberships((current) => {
      const existing = current[agentId] ?? [];
      if (existing.includes(projectId)) return current;
      const updated = { ...current, [agentId]: [...existing, projectId] };
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }
      return updated;
    });
  };

  return { memberships, joinProject, ready };
}
