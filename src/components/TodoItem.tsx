import type { Todo } from "../App"

interface Props {
  todo: Todo
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
  editTodo: (id: string, newText: string) => void
  startEditing: (id: string, text: string) => void
  originalText: string
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  editTodo,
  startEditing,
  originalText,
  setTodos,
}: Props) {

  function handleEditKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value.trim()
      if (value.length <= 1) return
      editTodo(todo.id, value)
      e.currentTarget.blur()
    }
  }

  function handleEditBlur(e: React.FocusEvent<HTMLInputElement>) {
    const value = e.target.value.trim()
    if (value.length <= 1) {
      setTodos(prev =>
        prev.map(t =>
          t.id === todo.id ? { ...t, text: originalText, editing: false } : t
        )
      )
    } else {
      setTodos(prev =>
        prev.map(t =>
          t.id === todo.id ? { ...t, text: value, editing: false } : t
        )
      )
    }
  }

  return (
    <li
      className={`relative text-2xl border-b border-[#ededed] bg-white transition-colors duration-200 
    ${todo.completed ? "completed" : ""} 
    last:border-b-0`}
    >
      <div className={`todo-content ${todo.editing ? 'editing' : ''}`}>
        <input
          type="checkbox"
          className="toggle"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          aria-label="New todo"
        />
        {todo.editing ? (
          <input
            type="text"
            className="edit-input"
            defaultValue={todo.text}
            onKeyDown={handleEditKeyDown}
            onBlur={handleEditBlur}
            autoFocus
            aria-label="edit-input"
          />
        ) : (
          <span
            className="todo-text"
            onDoubleClick={() => startEditing(todo.id, todo.text)}
          >
            {todo.text}
          </span>
        )}
        <button className="delete-btn" onClick={() => deleteTodo(todo.id)} aria-label="Delete todo" />
      </div>
    </li>
  )
}
export default TodoItem
