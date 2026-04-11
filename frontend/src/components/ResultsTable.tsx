import { useState } from "react";

interface Props {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
}

const PAGE_SIZE = 25;

function formatTime(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`;
}

const CURRENCY_COLS = /sales|revenue|profit|amount|price|cost/i;
const SKIP_SUMMARY_COLS = /id|code|postal|row/i;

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

function isNumericCol(col: string, rows: (string | number | null)[][]): boolean {
  if (SKIP_SUMMARY_COLS.test(col)) return false;
  return rows.some((row) => {
    const colIdx = -1; // resolved at call site
    void colIdx;
    return false;
  });
}

function colIsNumeric(colIdx: number, rows: (string | number | null)[][]): boolean {
  const col = rows.find((r) => r[colIdx] !== null)?.[colIdx];
  if (col === null || col === undefined) return false;
  return !isNaN(Number(col));
}

function PageButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "4px 10px",
        fontSize: 12,
        fontWeight: 600,
        borderRadius: 6,
        border: "1px solid #e5e7eb",
        background: disabled ? "#f9fafb" : "#fff",
        color: disabled ? "#d1d5db" : "#374151",
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}

export function ResultsTable({ columns, rows, rowCount, executionTimeMs }: Props) {
  const [page, setPage] = useState(0);

  // Empty state
  if (rowCount === 0) {
    return (
      <div style={{ textAlign: "center", padding: "32px 0", color: "#9ca3af" }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🔍</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>No results found</div>
        <div style={{ fontSize: 12 }}>Try broadening your query or removing filters.</div>
      </div>
    );
  }

  const totalPages = Math.ceil(rows.length / PAGE_SIZE);
  const pageRows = rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Compute column totals for numeric columns (shown in summary bar)
  const numericColIndices = columns
    .map((col, i) => ({ col, i }))
    .filter(({ col, i }) => !SKIP_SUMMARY_COLS.test(col) && colIsNumeric(i, rows));

  const colTotals: Record<number, number> = {};
  for (const { i } of numericColIndices) {
    colTotals[i] = rows.reduce((sum, row) => sum + (Number(row[i]) || 0), 0);
  }

  return (
    <div>
      {/* Summary bar for numeric columns */}
      {numericColIndices.length > 0 && rows.length > 1 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 20px",
            padding: "10px 12px",
            background: "#f0f9ff",
            border: "1px solid #bae6fd",
            borderRadius: 8,
            marginBottom: 12,
            fontSize: 12,
          }}
        >
          <span style={{ fontWeight: 700, color: "#0369a1", marginRight: 4 }}>Totals:</span>
          {numericColIndices.map(({ col, i }) => (
            <span key={col} style={{ color: "#0c4a6e" }}>
              <span style={{ fontWeight: 600 }}>{col}:</span>{" "}
              {formatCell(col, colTotals[i])}
            </span>
          ))}
        </div>
      )}

      {/* Meta + top pagination */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <p style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500, margin: 0 }}>
          {rowCount} result{rowCount !== 1 ? "s" : ""} &middot; {formatTime(executionTimeMs)}
        </p>
        {totalPages > 1 && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <PageButton onClick={() => setPage(0)} disabled={page === 0}>«</PageButton>
            <PageButton onClick={() => setPage((p) => p - 1)} disabled={page === 0}>‹ Prev</PageButton>
            <span style={{ fontSize: 12, color: "#6b7280", whiteSpace: "nowrap" }}>
              Page {page + 1} of {totalPages}
            </span>
            <PageButton onClick={() => setPage((p) => p + 1)} disabled={page === totalPages - 1}>Next ›</PageButton>
            <PageButton onClick={() => setPage(totalPages - 1)} disabled={page === totalPages - 1}>»</PageButton>
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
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
            {pageRows.map((row, i) => (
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

      {/* Bottom pagination */}
      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 12 }}>
          <PageButton onClick={() => setPage(0)} disabled={page === 0}>«</PageButton>
          <PageButton onClick={() => setPage((p) => p - 1)} disabled={page === 0}>‹ Prev</PageButton>
          <span style={{ fontSize: 12, color: "#6b7280" }}>Page {page + 1} of {totalPages}</span>
          <PageButton onClick={() => setPage((p) => p + 1)} disabled={page === totalPages - 1}>Next ›</PageButton>
          <PageButton onClick={() => setPage(totalPages - 1)} disabled={page === totalPages - 1}>»</PageButton>
        </div>
      )}
    </div>
  );
}
