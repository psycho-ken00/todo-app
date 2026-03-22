export interface Todo {
  id: string
  title: string
  description?: string
  category: string
  priority: 'high' | 'medium' | 'low'
  dueDate?: string
  completed: boolean
  createdAt: string
}

export interface FilterState {
  category: string
  priority: 'high' | 'medium' | 'low' | 'all'
  status: 'all' | 'active' | 'completed'
  keyword: string
}

export const DEFAULT_CATEGORIES = ['工作', '学习', '个人']

export const PRIORITY_LABELS: Record<Todo['priority'], string> = {
  high: '高',
  medium: '中',
  low: '低',
}

export const PRIORITY_COLORS: Record<Todo['priority'], string> = {
  high: 'red',
  medium: 'orange',
  low: 'green',
}
