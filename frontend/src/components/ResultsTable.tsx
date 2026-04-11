interface Props {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
}

function formatTime(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`;
}

const CURRENCY_COLS = /sales|revenue|profit|amount|price|cost/i;

function formatCell(col: string, val: string | number | null): string {
  if (val === null) return "";
  const num = Number(val);
  if (!isNaN(num) && val !== "") {
    const formatted = num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return CURRENCY_COLS.test(col) ? `$${formatted}` : formatted;
  }
  return String(val);
}

export function ResultsTable({ columns, rows, rowCount, executionTimeMs }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 8, fontWeight: 500 }}>
        {rowCount} result{rowCount !== 1 ? "s" : ""} &middot; {formatTime(executionTimeMs)}
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "8px 12px",
                  background: "#f3f4f6",
                  borderBottom: "2px solid #e5e7eb",
                  fontWeight: 700,
                  color: "#111",
                  whiteSpace: "nowrap",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f9fafb" }}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid #f3f4f6",
                    whiteSpace: "nowrap",
                    color: "#111",
                  }}
                >
                  {cell === null
                    ? <span style={{ color: "#d1d5db" }}>NULL</span>
                    : formatCell(columns[j], cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
