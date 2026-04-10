import { useQuery } from "./hooks/useQuery";
import { QueryInput } from "./components/QueryInput";
import { SqlPreview } from "./components/SqlPreview";
import { ResultsTable } from "./components/ResultsTable";
import { ErrorBanner } from "./components/ErrorBanner";

export default function App() {
  const { runQuery, loading, error, result } = useQuery();

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "40px 24px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
        ClickHouse Query
      </h1>
      <p style={{ color: "#666", fontSize: 14, marginBottom: 24 }}>
        Ask a question in plain English. GPT-5 will generate the SQL and run it against ClickHouse.
      </p>

      <QueryInput onSubmit={(nl) => runQuery({ natural_language: nl })} loading={loading} />

      {error && <ErrorBanner message={error} />}

      {result && (
        <>
          <SqlPreview sql={result.generated_sql} />
          <ResultsTable
            columns={result.columns}
            rows={result.rows}
            rowCount={result.row_count}
            executionTimeMs={result.execution_time_ms}
          />
        </>
      )}
    </div>
  );
}
