interface Props {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: Props) {
  return (
    <div
      style={{
        padding: "12px 14px",
        background: "#fef2f2",
        border: "1px solid #fca5a5",
        borderRadius: 8,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        <span style={{ fontSize: 15, lineHeight: 1.4 }}>⚠️</span>
        <span style={{ color: "#b91c1c", fontSize: 13, lineHeight: 1.5 }}>{message}</span>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            flexShrink: 0,
            padding: "4px 12px",
            fontSize: 12,
            fontWeight: 600,
            borderRadius: 6,
            border: "1px solid #fca5a5",
            background: "#fff",
            color: "#b91c1c",
            cursor: "pointer",
            fontFamily: "inherit",
            whiteSpace: "nowrap",
          }}
        >
          ↺ Retry
        </button>
      )}
    </div>
  );
}
