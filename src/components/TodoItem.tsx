import { Checkbox, Tag, Button, Popconfirm, Space } from 'antd'
import { EditOutlined, DeleteOutlined } from '@ant-design/icons'
import type { Todo } from '../types'
import { PRIORITY_LABELS, PRIORITY_COLORS } from '../types'

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false
  const today = new Date().toLocaleDateString('sv') // 'YYYY-MM-DD' in local timezone
  return dueDate < today
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const overdue = isOverdue(todo.dueDate)

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: '12px 16px',
      background: '#fff',
      borderRadius: 8,
      marginBottom: 8,
      boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
    }}>
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ marginTop: 2 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 15,
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#999' : '#222',
          }}>
            {todo.title}
          </span>
          <Tag color={PRIORITY_COLORS[todo.priority]}>{PRIORITY_LABELS[todo.priority]}</Tag>
          <Tag>{todo.category}</Tag>
        </div>
        {todo.description && (
          <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{todo.description}</div>
        )}
        {todo.dueDate && (
          <div style={{ fontSize: 12, marginTop: 4, color: overdue ? '#ff4d4f' : '#999' }}>
            截止：{todo.dueDate}
          </div>
        )}
      </div>
      <Space>
        <Button
          size="small"
          icon={<EditOutlined />}
          onClick={() => onEdit(todo)}
          aria-label="编辑"
        >
          编辑
        </Button>
        <Popconfirm
          title="确认删除这条任务？"
          onConfirm={() => onDelete(todo.id)}
          okText="删除"
          cancelText="取消"
        >
          <Button size="small" icon={<DeleteOutlined />} danger aria-label="删除" />
        </Popconfirm>
      </Space>
    </div>
  )
}
