import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

export default function TaskCard({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const isOverdue =
    task.due_date && new Date(task.due_date) < new Date() && task.status !== 'done'

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-lg shadow p-3 cursor-grab active:cursor-grabbing select-none"
      {...attributes}
      {...listeners}
    >
      <p className="text-sm font-medium text-gray-800 mb-2 break-words">{task.title}</p>

      {task.description && (
        <p className="text-xs text-gray-500 mb-2 break-words line-clamp-2">
          {task.description}
        </p>
      )}

      {task.due_date && (
        <p className={`text-xs font-medium ${isOverdue ? 'text-red-500' : 'text-gray-400'}`}>
          期限: {task.due_date}
        </p>
      )}

      {/* ボタンはドラッグと干渉しないよう pointer-events を分離 */}
      <div
        className="flex gap-2 mt-3"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onEdit(task)}
          className="text-xs text-blue-500 hover:text-blue-700"
        >
          編集
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs text-red-400 hover:text-red-600"
        >
          削除
        </button>
      </div>
    </div>
  )
}
