import { Button } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types'

interface Props {
  todos: Todo[]
  allEmpty: boolean
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
  onClearFilters?: () => void
}

export function TodoList({ todos, allEmpty, onToggle, onEdit, onDelete, onClearFilters }: Props) {
  if (todos.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: '#999' }}>
        <InboxOutlined style={{ fontSize: 48, marginBottom: 16, display: 'block' }} />
        {allEmpty ? (
          <p>还没有任务，点击 ＋ 新建</p>
        ) : (
          <div>
            <p>没有符合条件的任务</p>
            {onClearFilters && (
              <Button onClick={onClearFilters}>清除筛选条件</Button>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
