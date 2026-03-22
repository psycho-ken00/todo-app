import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useTodos } from './useTodos'

const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  }
})()

Object.defineProperty(window, 'localStorage', { value: localStorageMock, configurable: true })

beforeEach(() => {
  localStorageMock.clear()
  vi.clearAllMocks()
})

describe('useTodos - initial state', () => {
  it('starts with empty todos and default categories', () => {
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toEqual([])
    expect(result.current.categories).toEqual(['工作', '学习', '个人'])
  })

  it('loads todos from localStorage on mount', () => {
    const stored = [{
      id: '1', title: 'Test', category: '工作',
      priority: 'high', completed: false, createdAt: '2026-01-01T00:00:00.000Z'
    }]
    localStorageMock.setItem('todos', JSON.stringify(stored))
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].title).toBe('Test')
  })

  it('handles corrupt localStorage gracefully', () => {
    localStorageMock.setItem('todos', 'not-json{{{')
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toEqual([])
  })
})

describe('useTodos - CRUD', () => {
  it('adds a todo', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Buy milk', category: '个人', priority: 'low', completed: false })
    })
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].title).toBe('Buy milk')
    expect(result.current.todos[0].id).toBeTruthy()
  })

  it('persists added todo to localStorage', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Buy milk', category: '个人', priority: 'low', completed: false })
    })
    const stored = JSON.parse(localStorageMock.getItem('todos') ?? '[]')
    expect(stored).toHaveLength(1)
  })

  it('deletes a todo by id', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'To delete', category: '工作', priority: 'high', completed: false })
    })
    const id = result.current.todos[0].id
    act(() => { result.current.deleteTodo(id) })
    expect(result.current.todos).toHaveLength(0)
  })

  it('updates a todo', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Old title', category: '工作', priority: 'medium', completed: false })
    })
    const id = result.current.todos[0].id
    act(() => { result.current.updateTodo(id, { title: 'New title' }) })
    expect(result.current.todos[0].title).toBe('New title')
  })

  it('toggles completed', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Task', category: '学习', priority: 'low', completed: false })
    })
    const id = result.current.todos[0].id
    act(() => { result.current.toggleComplete(id) })
    expect(result.current.todos[0].completed).toBe(true)
    act(() => { result.current.toggleComplete(id) })
    expect(result.current.todos[0].completed).toBe(false)
  })
})

describe('useTodos - filtering', () => {
  it('filters by category', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Work task', category: '工作', priority: 'high', completed: false })
      result.current.addTodo({ title: 'Study task', category: '学习', priority: 'medium', completed: false })
      result.current.setFilters({ category: '工作' })
    })
    expect(result.current.filtered).toHaveLength(1)
    expect(result.current.filtered[0].title).toBe('Work task')
  })

  it('filters by priority', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'High', category: '工作', priority: 'high', completed: false })
      result.current.addTodo({ title: 'Low', category: '工作', priority: 'low', completed: false })
      result.current.setFilters({ priority: 'high' })
    })
    expect(result.current.filtered).toHaveLength(1)
    expect(result.current.filtered[0].title).toBe('High')
  })

  it('filters by status: active only', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Done', category: '工作', priority: 'low', completed: true })
      result.current.addTodo({ title: 'Todo', category: '工作', priority: 'low', completed: false })
      result.current.setFilters({ status: 'active' })
    })
    expect(result.current.filtered).toHaveLength(1)
    expect(result.current.filtered[0].title).toBe('Todo')
  })

  it('filters by keyword (case-insensitive)', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Read book', category: '学习', priority: 'medium', completed: false })
      result.current.addTodo({ title: 'Write report', category: '工作', priority: 'high', completed: false })
      result.current.setFilters({ keyword: 'read' })
    })
    expect(result.current.filtered).toHaveLength(1)
  })
})

describe('useTodos - categories', () => {
  it('adds a new category', () => {
    const { result } = renderHook(() => useTodos())
    act(() => { result.current.addCategory('健康') })
    expect(result.current.categories).toContain('健康')
  })

  it('does not add duplicate categories', () => {
    const { result } = renderHook(() => useTodos())
    act(() => { result.current.addCategory('工作') })
    expect(result.current.categories.filter(c => c === '工作')).toHaveLength(1)
  })

  it('deletes a category with no todos', () => {
    const { result } = renderHook(() => useTodos())
    act(() => { result.current.addCategory('临时') })
    act(() => { result.current.deleteCategory('临时') })
    expect(result.current.categories).not.toContain('临时')
  })

  it('returns error string when deleting category with associated todos', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo({ title: 'Task', category: '工作', priority: 'high', completed: false })
    })
    let error: string | null = null
    act(() => { error = result.current.deleteCategory('工作') })
    expect(error).toContain('1')
    expect(result.current.categories).toContain('工作')
  })
})
