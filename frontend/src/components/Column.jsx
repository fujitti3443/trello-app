import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

const COLUMN_STYLES = {
  todo:        { label: '未着手', bg: 'bg-gray-100', header: 'bg-gray-300 text-gray-700' },
  in_progress: { label: '進行中', bg: 'bg-blue-50',  header: 'bg-blue-400 text-white' },
  done:        { label: '完了',   bg: 'bg-green-50', header: 'bg-green-500 text-white' },
}

export default function Column({ status, tasks, onEdit, onDelete, onAddTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const { label, bg, header } = COLUMN_STYLES[status]

  return (
    <div className={`flex flex-col rounded-xl overflow-hidden w-72 shrink-0 shadow-sm`}>
      {/* ヘッダー */}
      <div className={`${header} px-4 py-2 flex items-center justify-between`}>
        <span className="font-semibold text-sm">{label}</span>
        <span className="text-xs bg-white bg-opacity-30 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      {/* カードエリア（Droppable） */}
      <div
        ref={setNodeRef}
        className={`${bg} flex-1 p-2 flex flex-col gap-2 min-h-32 transition-colors ${
          isOver ? 'bg-opacity-80 ring-2 ring-blue-300 ring-inset' : ''
        }`}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </SortableContext>
      </div>

      {/* タスク追加ボタン */}
      <button
        onClick={() => onAddTask(status)}
        className={`${bg} text-gray-500 hover:text-gray-700 text-sm py-2 border-t border-gray-200 hover:bg-gray-200 transition-colors`}
      >
        + タスクを追加
      </button>
    </div>
  )
}
