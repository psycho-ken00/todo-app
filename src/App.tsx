import { useState } from 'react'
import { Layout, Button, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useTodos } from './hooks/useTodos'
import { FilterBar } from './components/FilterBar'
import { TodoList } from './components/TodoList'
import { TodoForm } from './components/TodoForm'
import type { Todo } from './types'

const { Header, Content } = Layout

export default function App() {
  const {
    todos, filtered, filters, categories,
    addTodo, updateTodo, deleteTodo, toggleComplete,
    setFilters, addCategory, deleteCategory,
  } = useTodos()

  const [formOpen, setFormOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  function handleEdit(todo: Todo) {
    setEditingTodo(todo)
    setFormOpen(true)
  }

  function handleSubmit(values: Omit<Todo, 'id' | 'createdAt'>) {
    if (editingTodo) {
      updateTodo(editingTodo.id, values)
    } else {
      addTodo(values)
    }
    setFormOpen(false)
    setEditingTodo(null)
  }

  function handleCancel() {
    setFormOpen(false)
    setEditingTodo(null)
  }

  function clearFilters() {
    setFilters({ category: 'all', priority: 'all', status: 'all', keyword: '' })
  }

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#fff',
        padding: '0 24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      }}>
        <Typography.Title level={4} style={{ margin: 0 }}>📝 TODO 管理</Typography.Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setFormOpen(true)}>
          新建任务
        </Button>
      </Header>
      <Content style={{ maxWidth: 800, margin: '24px auto', padding: '0 16px', width: '100%' }}>
        <FilterBar
          filters={filters}
          categories={categories}
          todos={todos}
          onFiltersChange={setFilters}
          onAddCategory={addCategory}
          onDeleteCategory={deleteCategory}
        />
        <TodoList
          todos={filtered}
          allEmpty={todos.length === 0}
          onToggle={toggleComplete}
          onEdit={handleEdit}
          onDelete={deleteTodo}
          onClearFilters={clearFilters}
        />
      </Content>
      <TodoForm
        open={formOpen}
        editingTodo={editingTodo}
        categories={categories}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </Layout>
  )
}
