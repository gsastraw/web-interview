const API_URL = import.meta.env.VITE_API_URL

export const fetchTodoLists = async () => {
  const response = await fetch(`${API_URL}/todo-lists`)
  if (!response.ok) throw new Error(`Could not load todo lists: ${response.status}`)
  return response.json()
}

export const saveTodoList = async (id, todos) => {
  const response = await fetch(`${API_URL}/todo-lists/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todos }),
  })
  if (!response.ok) throw new Error(`Save failed: ${response.status}`)
  return response.json()
}
