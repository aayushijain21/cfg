import { useQuery } from "./hooks/useQuery";
import { QueryInput } from "./components/QueryInput";
import { SqlPreview } from "./components/SqlPreview";
import { ResultsTable } from "./components/ResultsTable";
import { StatCard } from "./components/StatCard";
import { ErrorBanner } from "./components/ErrorBanner";

const SCHEMA_BADGES = [
  { label: "Global Superstore", icon: "🌍" },
  { label: "4 years of orders", icon: "📅" },
  { label: "18 columns", icon: "🗂" },
];

const SCHEMA_INFO = [
  { group: "Dimensions", cols: "region, category, sub_category, segment, state, city, ship_mode" },
  { group: "Identifiers", cols: "order_id, customer_id, product_id, customer_name, product_name" },
  { group: "Dates", cols: "order_date, ship_date" },
  { group: "Metric", cols: "sales (Float64)" },
];

function LoadingDots({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 0", color: "#6b7280", fontSize: 14 }}>
      <span style={{ display: "flex", gap: 4 }}>
        {["dot-1", "dot-2", "dot-3"].map((cls) => (
          <span
            key={cls}
            className={cls}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#2563eb",
              display: "inline-block",
            }}
          />
        ))}
      </span>
      {label}
    </div>
  );
}

export default function App() {
  const { runQuery, retry, loadingPhase, loading, error, result } = useQuery();

  const isSingleValue =
    result !== null && result.row_count === 1 && result.columns.length === 1;

  return (
    <div
      style={{
        maxWidth: 760,
        margin: "0 auto",
        padding: "48px 24px 80px",
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: 32 }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "#111",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}
        >
          Superstore Analytics
        </h1>
        <p style={{ fontSize: 15, color: "#4b5563", marginBottom: 16 }}>
          Ask in plain English. We'll translate it to SQL and run it instantly.
        </p>

        {/* Dataset badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
          {SCHEMA_BADGES.map(({ label, icon }) => (
            <span
              key={label}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 10px",
                background: "#f3f4f6",
                border: "1px solid #e5e7eb",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 500,
                color: "#374151",
              }}
            >
              {icon} {label}
            </span>
          ))}
        </div>

        {/* Schema info */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 10,
            padding: "14px 16px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "10px 24px",
          }}
        >
          {SCHEMA_INFO.map(({ group, cols }) => (
            <div key={group}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 3 }}>
                {group}
              </div>
              <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.5 }}>{cols}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Query card */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 24,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          marginBottom: 24,
        }}
      >
        <QueryInput onSubmit={(nl) => runQuery({ natural_language: nl })} loadingPhase={loadingPhase} />

        {loading && (
          <LoadingDots
            label={loadingPhase === "generating" ? "Generating SQL…" : "Running query…"}
          />
        )}

        {error && <div style={{ marginTop: 12 }}><ErrorBanner message={error} onRetry={retry} /></div>}

        {/* Empty state */}
        {!loading && !error && !result && (
          <div
            style={{
              marginTop: 24,
              textAlign: "center",
              padding: "20px 0 8px",
              color: "#9ca3af",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>✨</div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>
              Ask your first question about the Superstore dataset
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="results-enter" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {isSingleValue ? (
            <StatCard
              columns={result.columns}
              rows={result.rows}
              executionTimeMs={result.execution_time_ms}
            />
          ) : (
            <div
              style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 24,
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              }}
            >
              <ResultsTable
                columns={result.columns}
                rows={result.rows}
                rowCount={result.row_count}
                executionTimeMs={result.execution_time_ms}
              />
            </div>
          )}

          <div
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: "16px 20px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <SqlPreview sql={result.generated_sql} />
          </div>
        </div>
      )}
    </div>
  );
}
