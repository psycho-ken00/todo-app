import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { TodoList } from './TodoList'
import type { Todo } from '../types'

const noop = vi.fn()

const mockTodos: Todo[] = [
  { id: '1', title: 'Task A', category: '工作', priority: 'high', completed: false, createdAt: '2026-01-01T00:00:00.000Z' },
  { id: '2', title: 'Task B', category: '学习', priority: 'low', completed: true, createdAt: '2026-01-02T00:00:00.000Z' },
]

describe('TodoList', () => {
  it('renders all todos', () => {
    render(<TodoList todos={mockTodos} allEmpty={false} onToggle={noop} onEdit={noop} onDelete={noop} />)
    expect(screen.getByText('Task A')).toBeInTheDocument()
    expect(screen.getByText('Task B')).toBeInTheDocument()
  })

  it('shows "no tasks" message when allEmpty is true', () => {
    render(<TodoList todos={[]} allEmpty={true} onToggle={noop} onEdit={noop} onDelete={noop} />)
    expect(screen.getByText(/还没有任务/)).toBeInTheDocument()
  })

  it('shows "no match" message when todos empty but allEmpty is false', () => {
    render(<TodoList todos={[]} allEmpty={false} onToggle={noop} onEdit={noop} onDelete={noop} />)
    expect(screen.getByText(/没有符合条件的任务/)).toBeInTheDocument()
  })
})
