interface Props {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
}

export function ResultsTable({ columns, rows, rowCount, executionTimeMs }: Props) {
  return (
    <div style={{ marginTop: 16, overflowX: "auto" }}>
      <p style={{ fontSize: 12, color: "#777", marginBottom: 6 }}>
        {rowCount} row{rowCount !== 1 ? "s" : ""} &middot; {executionTimeMs} ms
      </p>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 13,
        }}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "6px 10px",
                  background: "#f4f4f5",
                  borderBottom: "2px solid #ddd",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: "6px 10px",
                    borderBottom: "1px solid #eee",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cell === null ? <span style={{ color: "#aaa" }}>NULL</span> : String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
