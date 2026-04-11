import { useState } from "react";
import type { LoadingPhase } from "../hooks/useQuery";

const EXAMPLE_CHIPS = [
  "Total sales by category",
  "Sales by region, highest first",
  "Top 5 products by sales",
  "Sales in the West in the last 30 days",
];

interface Props {
  onSubmit: (nl: string) => void;
  loadingPhase: LoadingPhase;
}

export function QueryInput({ onSubmit, loadingPhase }: Props) {
  const [value, setValue] = useState("");
  const [btnHover, setBtnHover] = useState(false);
  const loading = loadingPhase !== "idle";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSubmit(trimmed);
  };

  const buttonLabel =
    loadingPhase === "generating"
      ? "Generating SQL…"
      : loadingPhase === "running"
      ? "Running query…"
      : "⚡ Generate & Run";

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder='Try: "Sales by category in the East"'
        rows={3}
        disabled={loading}
        style={{
          width: "100%",
          padding: "12px 14px",
          fontSize: 15,
          lineHeight: 1.5,
          borderRadius: 8,
          border: "1px solid #e5e7eb",
          resize: "vertical",
          outline: "none",
          fontFamily: "inherit",
          color: "#111",
          background: loading ? "#f9fafb" : "#fff",
          transition: "border-color 0.15s",
        }}
        onFocus={(e) => { e.target.style.borderColor = "#2563eb"; }}
        onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; }}
      />

      {/* Example chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {EXAMPLE_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setValue(chip)}
            disabled={loading}
            style={{
              padding: "4px 10px",
              fontSize: 12,
              fontWeight: 500,
              borderRadius: 999,
              border: "1px solid #bfdbfe",
              background: "#eff6ff",
              color: "#1d4ed8",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.5 : 1,
              fontFamily: "inherit",
              transition: "background 0.1s",
            }}
            onMouseEnter={(e) => { if (!loading) (e.target as HTMLButtonElement).style.background = "#dbeafe"; }}
            onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.background = "#eff6ff"; }}
          >
            {chip}
          </button>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading || !value.trim()}
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        style={{
          alignSelf: "flex-start",
          padding: "10px 22px",
          fontSize: 14,
          fontWeight: 600,
          borderRadius: 8,
          border: "none",
          background: loading || !value.trim() ? "#9ca3af" : btnHover ? "#1d4ed8" : "#2563eb",
          color: "#fff",
          cursor: loading || !value.trim() ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          transition: "background 0.15s",
          letterSpacing: "0.01em",
        }}
      >
        {buttonLabel}
      </button>
    </form>
  );
}
