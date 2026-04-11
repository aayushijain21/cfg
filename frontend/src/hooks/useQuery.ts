import { useState } from "react";
import type { QueryRequest, QueryResponse } from "../types/api";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export type LoadingPhase = "idle" | "generating" | "running";

export function useQuery() {
  const [loadingPhase, setLoadingPhase] = useState<LoadingPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QueryResponse | null>(null);

  const runQuery = async (request: QueryRequest) => {
    setLoadingPhase("generating");
    setError(null);
    setResult(null);

    // Flip to "running" after a short delay to reflect that SQL has been generated
    const phaseTimer = setTimeout(() => setLoadingPhase("running"), 2000);

    try {
      const res = await fetch(`${API_BASE}/api/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Unknown error" }));
        throw new Error(err.detail ?? "Request failed");
      }

      const data: QueryResponse = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      clearTimeout(phaseTimer);
      setLoadingPhase("idle");
    }
  };

  return { runQuery, loadingPhase, loading: loadingPhase !== "idle", error, result };
}
