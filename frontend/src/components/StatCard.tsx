interface Props {
  columns: string[];
  rows: (string | number | null)[][];
  executionTimeMs: number;
}

function formatValue(col: string, val: string | number | null): string {
  if (val === null) return "—";
  if (typeof val === "number" || (typeof val === "string" && !isNaN(Number(val)))) {
    const num = Number(val);
    const isCurrency = /sales|revenue|profit|amount/i.test(col);
    const formatted = num.toLocaleString("en-US", { maximumFractionDigits: 2 });
    return isCurrency ? `$${formatted}` : formatted;
  }
  return String(val);
}

function humanizeLabel(col: string): string {
  return col.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatTime(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`;
}

export function StatCard({ columns, rows, executionTimeMs }: Props) {
  const col = columns[0];
  const val = rows[0]?.[0] ?? null;
  const label = humanizeLabel(col);
  const value = formatValue(col, val);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "28px 32px",
        display: "inline-flex",
        flexDirection: "column",
        gap: 6,
        minWidth: 220,
      }}
    >
      <span style={{ fontSize: 22 }}>📊</span>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 36, fontWeight: 800, color: "#111", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
        1 result &middot; {formatTime(executionTimeMs)}
      </div>
    </div>
  );
}
