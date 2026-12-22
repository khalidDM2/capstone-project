 import { useState } from 'react';

export function TaskForm({ onSubmit }) {
  const [task, setTask] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) {
      setError('Please enter a task description.');
      return;
    }
    if (trimmed.length < 3) {
      setError('Task must be at least 3 characters.');
      return;
    }
    setError('');
    onSubmit(trimmed);
    setTask('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-input">Task description</label>
      <input
        id="task-input"
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="e.g., Fix login bug"
      />
      <button type="submit">Analyze Task</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}