import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types'

const baseTodo: Todo = {
  id: '1',
  title: 'Buy groceries',
  category: '个人',
  priority: 'medium',
  completed: false,
  createdAt: '2026-03-01T00:00:00.000Z',
}

const noop = vi.fn()

describe('TodoItem', () => {
  it('renders title and priority tag', () => {
    render(<TodoItem todo={baseTodo} onToggle={noop} onEdit={noop} onDelete={noop} />)
    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
    expect(screen.getByText('中')).toBeInTheDocument()
  })

  it('calls onToggle when checkbox clicked', async () => {
    const onToggle = vi.fn()
    render(<TodoItem todo={baseTodo} onToggle={onToggle} onEdit={noop} onDelete={noop} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith('1')
  })

  it('calls onEdit when edit button clicked', async () => {
    const onEdit = vi.fn()
    render(<TodoItem todo={baseTodo} onToggle={noop} onEdit={onEdit} onDelete={noop} />)
    await userEvent.click(screen.getByRole('button', { name: /编辑/i }))
    expect(onEdit).toHaveBeenCalledWith(baseTodo)
  })

  it('shows overdue date in red when dueDate is past', () => {
    const overdueTodo = { ...baseTodo, dueDate: '2020-01-01' }
    render(<TodoItem todo={overdueTodo} onToggle={noop} onEdit={noop} onDelete={noop} />)
    const dateEl = screen.getByText(/2020-01-01/)
    expect(dateEl).toHaveStyle({ color: '#ff4d4f' })
  })

  it('applies strikethrough when completed', () => {
    const doneTodo = { ...baseTodo, completed: true }
    render(<TodoItem todo={doneTodo} onToggle={noop} onEdit={noop} onDelete={noop} />)
    expect(screen.getByText('Buy groceries')).toHaveStyle({ textDecoration: 'line-through' })
  })

  it.todo('calls onDelete when delete confirmed via Popconfirm')
  // Skipped: Popconfirm portal rendering triggers ResizeObserver which is not available in JSDOM.
  // To test this properly, either polyfill ResizeObserver in the test setup or use an e2e framework.
})
