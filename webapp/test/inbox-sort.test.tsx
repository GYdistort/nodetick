import { renderToStaticMarkup } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import TasksPage from '../src/pages/app/TasksPage';
import type { Task } from '../src/lib/types';

const { state } = vi.hoisted(() => ({
  state: {
    projects: [], completed: [], abandoned: [], filters: [], tags: [], selectedIds: [],
    tasks: [
      { id: 'none', priority: 0, sortOrder: 0, pinned: false, dueDate: null },
      { id: 'low', priority: 1, sortOrder: 1, pinned: true, dueDate: '2020-01-01' },
      { id: 'medium', priority: 3, sortOrder: 2, pinned: false, dueDate: null },
      { id: 'high', priority: 5, sortOrder: 3, pinned: false, dueDate: null },
      { id: 'urgent', priority: 5, sortOrder: 4, pinned: false, dueDate: '2020-01-02' },
    ].map((task) => ({ ...task, title: task.id, projectId: 'inbox' })),
  },
}));

vi.mock('../src/stores/store', () => ({
  INBOX_ID: 'inbox',
  useStore: (select?: (s: typeof state) => unknown) => select ? select(state) : state,
}));
vi.mock('../src/pages/app/QuickAdd', () => ({ QuickAdd: () => null }));
vi.mock('../src/pages/app/TaskRow', () => ({
  TaskRow: ({ task }: { task: Task }) => <span data-task={task.id} />,
}));

function order(scope: string) {
  const markup = renderToStaticMarkup(
    <StaticRouter location={'/app/tasks/' + scope}>
      <Routes><Route path="/app/tasks/:scope" element={<TasksPage />} /></Routes>
    </StaticRouter>,
  );
  return Array.from(markup.matchAll(/data-task="([^"]+)"/g), (match) => match[1]);
}

describe('default task order', () => {
  it('orders the inbox by priority before dates, pins or manual order', () => {
    expect(order('inbox')).toEqual(['urgent', 'high', 'medium', 'low', 'none']);
  });

  it('preserves the All date sections and Today priority order', () => {
    expect(order('all')).toEqual(['low', 'urgent', 'none', 'medium', 'high']);
    expect(order('today')).toEqual(['urgent', 'low']);
  });
});
