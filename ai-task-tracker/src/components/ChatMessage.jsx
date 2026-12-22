export function ChatMessage({ status, parts = [], error, onRetry }) {
  if (status === 'pending') {
    return (
      <div role="status" aria-live="polite">
        Thinking...
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>{error || 'Something went wrong.'}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <article aria-label="Assistant message">
      {parts.map((part, index) => {
        if (part.type === 'text') {
          return <p key={index}>{part.text}</p>;
        }
        if (part.type === 'tool') {
          return (
            <div key={index} role="region" aria-label={`Tool ${part.toolName}`}>
              <strong>{part.toolName}:</strong> {part.result}
            </div>
          );
        }
        return null;
      })}
      {status === 'streaming' && (
        <span role="status" aria-label="Streaming">
          ...
        </span>
      )}
    </article>
  );
}