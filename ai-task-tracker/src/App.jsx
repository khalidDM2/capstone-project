import { useState } from 'react';
import { ChatMessage } from './components/ChatMessage';
import { TaskForm } from './components/TaskForm';
import { ToolResult } from './components/ToolResult';
import './App.css';

function App() {
  const [status, setStatus] = useState('idle');
  const [parts, setParts] = useState([]);
  const [error, setError] = useState('');
  const [toolData, setToolData] = useState(null);
  const [lastTask, setLastTask] = useState('');

  const handleAnalyze = async (task) => {
    setLastTask(task);
    setStatus('pending');
    setError('');
    setParts([]);
    setToolData(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task }),
      });

      if (!res.ok) {
        throw new Error('AI service failed');
      }

      const data = await res.json();
      setParts([{ type: 'text', text: data.reply }]);
      if (data.toolResult) {
        setToolData(data.toolResult);
      }
      setStatus('done');
    } catch (err) {
      setError(err.message || 'Network error');
      setStatus('error');
    }
  };

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', padding: '1rem' }}>
      <h1>AI Task Tracker</h1>
      <TaskForm onSubmit={handleAnalyze} />

      {status !== 'idle' && (
        <div style={{ marginTop: '1.5rem' }}>
          <ChatMessage
            status={status}
            parts={parts}
            error={error}
            onRetry={() => handleAnalyze(lastTask)}
          />
        </div>
      )}

      {toolData && (
        <div style={{ marginTop: '1.5rem' }}>
          <ToolResult
            title="Task Analysis"
            status="Completed"
            priority={toolData.priority}
            summary={toolData.summary}
          />
        </div>
      )}
    </main>
  );
}

export default App;
<section>
  <h2>Send Feedback</h2>
  <form action="https://formspree.io/f/YOUR_ENDPOINT_ID" method="POST">
    <input type="text" name="name" placeholder="Your name" required />
    <input type="email" name="email" placeholder="Your email" required />
    <textarea name="message" placeholder="Message..." required />
    <button type="submit">Send</button>
  </form>
</section>