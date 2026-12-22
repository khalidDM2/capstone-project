 import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ChatMessage } from '../components/ChatMessage';
import { TaskForm } from '../components/TaskForm';
import { ToolResult } from '../components/ToolResult';
import App from '../App';

describe('ChatMessage Renderer', () => {
  it('renders pending state', () => {
    render(<ChatMessage status="pending" />);
    expect(screen.getByRole('status')).toHaveTextContent(/thinking/i);
  });

  it('renders streaming state with text and tool parts', () => {
    render(
      <ChatMessage
        status="streaming"
        parts={[
          { type: 'text', text: 'Breaking down your task' },
          { type: 'tool', toolName: 'priorityEstimator', result: 'High' },
        ]}
      />
    );
    expect(screen.getByText(/breaking down your task/i)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /tool priorityEstimator/i })).toHaveTextContent(/high/i);
    expect(screen.getByRole('status', { name: /streaming/i })).toBeInTheDocument();
  });

  it('renders error state and triggers retry button', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ChatMessage status="error" error="API timeout" onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent(/api timeout/i);
    await user.click(screen.getByRole('button', { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('TaskForm Validation', () => {
  it('shows error when submitted empty', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TaskForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /analyze task/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/please enter a task/i);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits valid task input', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TaskForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/task description/i), 'Deploy app');
    await user.click(screen.getByRole('button', { name: /analyze task/i }));
    expect(onSubmit).toHaveBeenCalledWith('Deploy app');
  });
});

describe('ToolResult Component', () => {
  it('displays heading, status, priority, and summary', () => {
    render(
      <ToolResult
        title="Task Analysis"
        status="Completed"
        priority="High"
        summary="Estimated 2 hours."
      />
    );
    expect(screen.getByRole('heading', { name: /task analysis/i })).toBeInTheDocument();
    expect(screen.getByText(/completed/i)).toBeInTheDocument();
    expect(screen.getByText(/high/i)).toBeInTheDocument();
    expect(screen.getByText(/estimated 2 hours/i)).toBeInTheDocument();
  });
});

describe('App AI Route Mocking', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('mocks /api/chat and renders reply + tool result', async () => {
    const user = userEvent.setup();
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: 'Task broken into 3 steps.',
        toolResult: { priority: 'Medium', summary: 'Ready to start.' },
      }),
    });

    render(<App />);
    await user.type(screen.getByLabelText(/task description/i), 'Write unit tests');
    await user.click(screen.getByRole('button', { name: /analyze task/i }));

    expect(await screen.findByText(/task broken into 3 steps/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /task analysis/i })).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith('/api/chat', expect.any(Object));
  });
});