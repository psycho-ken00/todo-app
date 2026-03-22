import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { FilterBar } from './FilterBar'
import type { FilterState } from '../types'

const defaultFilters: FilterState = { category: 'all', priority: 'all', status: 'all', keyword: '' }
const noop = vi.fn()

describe('FilterBar', () => {
  it('renders "全部" tab and category tabs', () => {
    render(
      <FilterBar
        filters={defaultFilters}
        categories={['工作', '学习', '个人']}
        todos={[]}
        onFiltersChange={noop}
        onAddCategory={noop}
        onDeleteCategory={noop}
      />
    )
    expect(screen.getByText('全部')).toBeInTheDocument()
    expect(screen.getByText('工作')).toBeInTheDocument()
  })

  it('calls onFiltersChange with category when tab clicked', async () => {
    const onFiltersChange = vi.fn()
    render(
      <FilterBar
        filters={defaultFilters}
        categories={['工作', '学习']}
        todos={[]}
        onFiltersChange={onFiltersChange}
        onAddCategory={noop}
        onDeleteCategory={noop}
      />
    )
    await userEvent.click(screen.getByText('工作'))
    expect(onFiltersChange).toHaveBeenCalledWith(expect.objectContaining({ category: '工作' }))
  })

  it('shows error message when deleting category with todos', async () => {
    const onDeleteCategory = vi.fn().mockReturnValue('该分类下还有 1 条任务，请先移动或删除这些任务')
    render(
      <FilterBar
        filters={defaultFilters}
        categories={['临时']}
        todos={[{ id: '1', title: 'T', category: '临时', priority: 'high', completed: false, createdAt: '' }]}
        onFiltersChange={noop}
        onAddCategory={noop}
        onDeleteCategory={onDeleteCategory}
      />
    )
    const deleteBtn = screen.getByRole('button', { name: /删除分类/ })
    await userEvent.click(deleteBtn)
    expect(onDeleteCategory).toHaveBeenCalledWith('临时')
  })
})
