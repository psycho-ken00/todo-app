import { useState } from 'react'
import { Tabs, Select, Input, Button, Space, Popover, message } from 'antd'
import { PlusOutlined, CloseOutlined } from '@ant-design/icons'
import type { FilterState, Todo } from '../types'
import { DEFAULT_CATEGORIES } from '../types'

interface Props {
  filters: FilterState
  categories: string[]
  /** Passed from parent for potential future use (e.g., badge counts per category). Not used in current rendering. */
  todos: Todo[]
  onFiltersChange: (filters: Partial<FilterState>) => void
  onAddCategory: (name: string) => void
  onDeleteCategory: (name: string) => string | null
}

export function FilterBar({ filters, categories, todos: _todos, onFiltersChange, onAddCategory, onDeleteCategory }: Props) {
  const [newCatName, setNewCatName] = useState('')
  const [addPopoverOpen, setAddPopoverOpen] = useState(false)

  function handleAddCategory() {
    const trimmed = newCatName.trim()
    if (!trimmed) return
    onAddCategory(trimmed)
    setNewCatName('')
    setAddPopoverOpen(false)
  }

  function handleDeleteCategory(name: string) {
    const error = onDeleteCategory(name)
    if (error) {
      message.error(error)
    } else if (filters.category === name) {
      onFiltersChange({ category: 'all' })
    }
  }

  const tabItems = [
    { key: 'all', label: '全部' },
    ...categories.map(cat => ({
      key: cat,
      label: (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {cat}
          {!DEFAULT_CATEGORIES.includes(cat) && (
            <CloseOutlined
              style={{ fontSize: 10, color: '#999' }}
              onClick={e => { e.stopPropagation(); handleDeleteCategory(cat) }}
              role="button"
              aria-label="删除分类"
            />
          )}
        </span>
      ),
    })),
    {
      key: '__add__',
      label: (
        <Popover
          open={addPopoverOpen}
          onOpenChange={setAddPopoverOpen}
          trigger="click"
          content={
            <Space>
              <Input
                size="small"
                placeholder="分类名称"
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                onPressEnter={handleAddCategory}
                style={{ width: 120 }}
              />
              <Button size="small" type="primary" onClick={handleAddCategory}>确定</Button>
            </Space>
          }
        >
          <span><PlusOutlined /> 新增</span>
        </Popover>
      ),
    },
  ]

  return (
    <div style={{ background: '#fff', padding: '0 16px', borderRadius: 8, marginBottom: 16 }}>
      <Tabs
        activeKey={filters.category === 'all' ? 'all' : filters.category}
        onChange={key => { if (key !== '__add__') onFiltersChange({ category: key }) }}
        items={tabItems}
        style={{ marginBottom: 0 }}
      />
      <Space style={{ padding: '8px 0 12px' }} wrap>
        <Select
          size="small"
          value={filters.priority}
          onChange={val => onFiltersChange({ priority: val })}
          style={{ width: 110 }}
          options={[
            { label: '全部优先级', value: 'all' },
            { label: '高', value: 'high' },
            { label: '中', value: 'medium' },
            { label: '低', value: 'low' },
          ]}
        />
        <Select
          size="small"
          value={filters.status}
          onChange={val => onFiltersChange({ status: val })}
          style={{ width: 110 }}
          options={[
            { label: '全部状态', value: 'all' },
            { label: '进行中', value: 'active' },
            { label: '已完成', value: 'completed' },
          ]}
        />
        <Input.Search
          size="small"
          placeholder="搜索任务"
          value={filters.keyword}
          onChange={e => onFiltersChange({ keyword: e.target.value })}
          style={{ width: 160 }}
          allowClear
        />
      </Space>
    </div>
  )
}
