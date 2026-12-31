/** Says plainly how far along a product is. Each page writes its own. */
export default function StatusNote({ children }: { children: React.ReactNode }) {
  return (
    <aside
      style={{
        background: "var(--accent-wash)",
        border: "1px solid var(--accent-soft)",
        borderRadius: "8px",
        padding: "1.5rem 1.75rem",
        maxWidth: "820px",
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.16em",
          color: "var(--accent)",
          marginBottom: "0.75rem",
        }}
      >
        ⬢ WHERE IT STANDS
      </div>
      <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "var(--ink-muted)", margin: 0 }}>
        {children}
      </p>
    </aside>
  );
}
