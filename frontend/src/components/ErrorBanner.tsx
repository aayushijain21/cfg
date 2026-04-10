interface Props {
  message: string;
}

export function ErrorBanner({ message }: Props) {
  return (
    <div
      style={{
        marginTop: 16,
        padding: "10px 14px",
        background: "#fef2f2",
        border: "1px solid #fca5a5",
        borderRadius: 6,
        color: "#b91c1c",
        fontSize: 13,
      }}
    >
      {message}
    </div>
  );
}
