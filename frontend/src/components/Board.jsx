import { useState, useEffect } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'

import Column from './Column'
import TaskCard from './TaskCard'
import TaskModal from './TaskModal'
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/tasks'

const STATUSES = ['todo', 'in_progress', 'done']

export default function Board() {
  const [tasks, setTasks] = useState([])
  const [activeTask, setActiveTask] = useState(null)
  const [modal, setModal] = useState(null) // null | { mode: 'create'|'edit', data }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // 初回ロード
  useEffect(() => {
    fetchTasks().then(setTasks).catch(console.error)
  }, [])

  const tasksByStatus = (status) => tasks.filter((t) => t.status === status)

  // ドラッグ開始
  const handleDragStart = ({ active }) => {
    setActiveTask(tasks.find((t) => t.id === active.id) || null)
  }

  // ドラッグ終了 → ステータス変更
  const handleDragEnd = async ({ active, over }) => {
    setActiveTask(null)
    if (!over) return

    const draggedTask = tasks.find((t) => t.id === active.id)
    if (!draggedTask) return

    // overがカラム(ステータス文字列)かタスクIDかを判定
    const overIsColumn = STATUSES.includes(over.id)
    const targetStatus = overIsColumn
      ? over.id
      : tasks.find((t) => t.id === over.id)?.status

    if (!targetStatus || draggedTask.status === targetStatus) return

    // 楽観的更新
    setTasks((prev) =>
      prev.map((t) => (t.id === draggedTask.id ? { ...t, status: targetStatus } : t))
    )

    try {
      await updateTask(draggedTask.id, { status: targetStatus })
    } catch (e) {
      console.error(e)
      // ロールバック
      setTasks((prev) =>
        prev.map((t) => (t.id === draggedTask.id ? { ...t, status: draggedTask.status } : t))
      )
    }
  }

  // タスク作成
  const handleSaveCreate = async (data) => {
    try {
      const created = await createTask(data)
      setTasks((prev) => [...prev, created])
      setModal(null)
    } catch (e) {
      console.error(e)
    }
  }

  // タスク更新
  const handleSaveEdit = async (data) => {
    try {
      const updated = await updateTask(modal.data.id, data)
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
      setModal(null)
    } catch (e) {
      console.error(e)
    }
  }

  // タスク削除
  const handleDelete = async (id) => {
    if (!window.confirm('このタスクを削除しますか？')) return
    try {
      await deleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  const handleModalSave = modal?.mode === 'edit' ? handleSaveEdit : handleSaveCreate

  return (
    <div className="min-h-screen bg-blue-600 p-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-white text-2xl font-bold">Trello App</h1>
        <button
          onClick={() => setModal({ mode: 'create', data: { status: 'todo' } })}
          className="bg-white text-blue-600 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors shadow"
        >
          + タスクを追加
        </button>
      </div>

      {/* カンバンボード */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 items-start overflow-x-auto pb-4">
          {STATUSES.map((status) => (
            <Column
              key={status}
              status={status}
              tasks={tasksByStatus(status)}
              onEdit={(task) => setModal({ mode: 'edit', data: task })}
              onDelete={handleDelete}
              onAddTask={(status) => setModal({ mode: 'create', data: { status } })}
            />
          ))}
        </div>

        {/* ドラッグ中のプレビュー */}
        <DragOverlay>
          {activeTask && (
            <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
          )}
        </DragOverlay>
      </DndContext>

      {/* モーダル */}
      {modal && (
        <TaskModal
          initialData={modal.data}
          onSave={handleModalSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
