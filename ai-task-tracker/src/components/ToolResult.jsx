export function ToolResult({ title, status, summary, priority }) {
  return (
    <section aria-label={title}>
      <h3>{title}</h3>
      <p>Status: {status}</p>
      {priority && <p>Priority: {priority}</p>}
      <p>{summary}</p>
    </section>
  );
}