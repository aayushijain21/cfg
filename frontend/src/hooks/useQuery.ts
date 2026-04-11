import { useRef, useState } from "react";
import type { QueryRequest, QueryResponse } from "../types/api";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export type LoadingPhase = "idle" | "generating" | "running";

function friendlyError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes("llm error") || msg.includes("gpt"))
    return "Couldn't generate SQL for this query. Try rephrasing it.";
  if (msg.includes("timeout") || msg.includes("timed out"))
    return "The query timed out. Try adding a LIMIT or simplifying the request.";
  if (msg.includes("validation") || msg.includes("select"))
    return "The generated SQL didn't pass safety checks. Try a different query.";
  if (msg.includes("clickhouse") || msg.includes("http"))
    return "Database error. The query may be invalid — try rephrasing.";
  return raw;
}

export function useQuery() {
  const [loadingPhase, setLoadingPhase] = useState<LoadingPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QueryResponse | null>(null);
  const lastRequest = useRef<QueryRequest | null>(null);

  const runQuery = async (request: QueryRequest) => {
    lastRequest.current = request;
    setLoadingPhase("generating");
    setError(null);
    setResult(null);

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
      const raw = e instanceof Error ? e.message : "Request failed";
      setError(friendlyError(raw));
    } finally {
      clearTimeout(phaseTimer);
      setLoadingPhase("idle");
    }
  };

  const retry = () => {
    if (lastRequest.current) runQuery(lastRequest.current);
  };

  return {
    runQuery,
    retry,
    loadingPhase,
    loading: loadingPhase !== "idle",
    error,
    result,
  };
}
