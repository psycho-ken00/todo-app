import { Modal, Form, Input, Select, DatePicker } from 'antd'
import dayjs from 'dayjs'
import type { Todo } from '../types'
import { PRIORITY_LABELS } from '../types'

interface Props {
  open: boolean
  editingTodo: Todo | null
  categories: string[]
  onSubmit: (values: Omit<Todo, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

export function TodoForm({ open, editingTodo, categories, onSubmit, onCancel }: Props) {
  const [form] = Form.useForm()

  function handleOk() {
    form.validateFields()
      .then(values => {
        onSubmit({
          title: values.title,
          description: values.description,
          category: values.category,
          priority: values.priority,
          dueDate: values.dueDate ? values.dueDate.format('YYYY-MM-DD') : undefined,
          completed: editingTodo?.completed ?? false,
        })
        form.resetFields()
      })
      .catch(() => {
        // Validation errors are displayed inline by Ant Design
      })
  }

  function handleCancel() {
    form.resetFields()
    onCancel()
  }

  const initialValues = editingTodo
    ? { ...editingTodo, dueDate: editingTodo.dueDate ? dayjs(editingTodo.dueDate) : undefined }
    : { priority: 'medium', category: categories[0] }

  return (
    <Modal
      title={editingTodo ? '编辑任务' : '新建任务'}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText={editingTodo ? '保存' : '创建'}
      cancelText="取消"
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        key={editingTodo?.id ?? 'new'}
      >
        <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入任务标题' }]}>
          <Input placeholder="任务标题" autoFocus />
        </Form.Item>
        <Form.Item name="description" label="备注">
          <Input.TextArea placeholder="备注（可选）" rows={2} />
        </Form.Item>
        <Form.Item name="category" label="分类" rules={[{ required: true }]}>
          <Select options={categories.map(c => ({ label: c, value: c }))} />
        </Form.Item>
        <Form.Item name="priority" label="优先级" rules={[{ required: true }]}>
          <Select
            options={(['high', 'medium', 'low'] as const).map(p => ({
              label: PRIORITY_LABELS[p],
              value: p,
            }))}
          />
        </Form.Item>
        <Form.Item name="dueDate" label="截止日期">
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
