interface Props {
  sql: string;
}

export function SqlPreview({ sql }: Props) {
  return (
    <details style={{ marginTop: 16 }}>
      <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: 13, color: "#555" }}>
        Generated SQL
      </summary>
      <pre
        style={{
          marginTop: 8,
          padding: "10px 14px",
          background: "#f4f4f5",
          borderRadius: 6,
          fontSize: 13,
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }}
      >
        <code>{sql}</code>
      </pre>
    </details>
  );
}
