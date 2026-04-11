import { useState } from "react";

interface Props {
  sql: string;
}

export function SqlPreview({ sql }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(sql).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <details style={{ marginTop: 20 }}>
      <summary
        style={{
          cursor: "pointer",
          fontWeight: 600,
          fontSize: 13,
          color: "#6b7280",
          userSelect: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ fontSize: 12 }}>▶</span>
        See how GPT translated your question
      </summary>
      <div style={{ position: "relative", marginTop: 10 }}>
        <button
          onClick={handleCopy}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            padding: "4px 10px",
            fontSize: 11,
            fontWeight: 600,
            borderRadius: 5,
            border: "1px solid #44475a",
            background: copied ? "#50fa7b22" : "#44475a",
            color: copied ? "#50fa7b" : "#cdd6f4",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "all 0.15s",
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <pre
          style={{
            margin: 0,
            padding: "16px 16px 16px 16px",
            background: "#1e1e2e",
            borderRadius: 8,
            fontSize: 13,
            overflowX: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            color: "#cdd6f4",
            fontFamily: "ui-monospace, Consolas, monospace",
            lineHeight: 1.6,
          }}
        >
          <code>{sql}</code>
        </pre>
      </div>
    </details>
  );
}
