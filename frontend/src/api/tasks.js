const BASE_URL = '/tasks'

// 全タスク取得
export async function fetchTasks() {
  const res = await fetch(BASE_URL)
  if (!res.ok) throw new Error('タスクの取得に失敗しました')
  return res.json()
}

// タスク作成
export async function createTask(data) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('タスクの作成に失敗しました')
  return res.json()
}

// タスク更新（ステータス変更・編集）
export async function updateTask(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('タスクの更新に失敗しました')
  return res.json()
}

// タスク削除
export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('タスクの削除に失敗しました')
}
