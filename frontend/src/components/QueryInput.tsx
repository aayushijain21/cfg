import { useState } from "react";

interface Props {
  onSubmit: (nl: string) => void;
  loading: boolean;
}

export function QueryInput({ onSubmit, loading }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder='e.g. "Show sales by category in the West"'
        rows={3}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px 12px",
          fontSize: 15,
          borderRadius: 6,
          border: "1px solid #ccc",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />
      <button
        type="submit"
        disabled={loading || !value.trim()}
        style={{
          alignSelf: "flex-start",
          padding: "8px 20px",
          fontSize: 14,
          fontWeight: 600,
          borderRadius: 6,
          border: "none",
          background: loading ? "#aaa" : "#2563eb",
          color: "#fff",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Running..." : "Run Query"}
      </button>
    </form>
  );
}
