import { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import type { Todo, FilterState } from '../types'
import { DEFAULT_CATEGORIES } from '../types'

const TODOS_KEY = 'todos'
const CATEGORIES_KEY = 'todo-categories'

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn(`Failed to save ${key} to localStorage`, e)
  }
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  priority: 'all',
  status: 'all',
  keyword: '',
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() =>
    loadFromStorage<Todo[]>(TODOS_KEY, [])
  )
  const [categories, setCategories] = useState<string[]>(() =>
    loadFromStorage<string[]>(CATEGORIES_KEY, DEFAULT_CATEGORIES)
  )
  const [filters, setFiltersState] = useState<FilterState>(DEFAULT_FILTERS)

  useEffect(() => { saveToStorage(TODOS_KEY, todos) }, [todos])
  useEffect(() => { saveToStorage(CATEGORIES_KEY, categories) }, [categories])

  const filtered = todos.filter(todo => {
    if (filters.category !== 'all' && todo.category !== filters.category) return false
    if (filters.priority !== 'all' && todo.priority !== filters.priority) return false
    if (filters.status === 'active' && todo.completed) return false
    if (filters.status === 'completed' && !todo.completed) return false
    if (filters.keyword && !todo.title.toLowerCase().includes(filters.keyword.toLowerCase())) return false
    return true
  })

  function addTodo(data: Omit<Todo, 'id' | 'createdAt'>) {
    const todo: Todo = { ...data, id: nanoid(), createdAt: new Date().toISOString() }
    setTodos(prev => [todo, ...prev])
  }

  function updateTodo(id: string, updates: Omit<Partial<Todo>, 'id' | 'createdAt'>) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }

  function deleteTodo(id: string) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function toggleComplete(id: string) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  function setFilters(partial: Partial<FilterState>) {
    setFiltersState(prev => ({ ...prev, ...partial }))
  }

  function addCategory(name: string) {
    setCategories(prev => prev.includes(name) ? prev : [...prev, name])
  }

  function deleteCategory(name: string): string | null {
    const count = todos.filter(t => t.category === name).length
    if (count > 0) return `该分类下还有 ${count} 条任务，请先移动或删除这些任务`
    setCategories(prev => prev.filter(c => c !== name))
    return null
  }

  return {
    todos,
    filtered,
    filters,
    categories,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    setFilters,
    addCategory,
    deleteCategory,
  }
}
