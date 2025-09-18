import type { Todo } from "../App"
import TodoItem from "./TodoItem"

interface Props {
  todos: Todo[]
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
  editTodo: (id: string, newText: string) => void
  startEditing: (id: string, text: string) => void
  originalText: string
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

function TodoList({
  todos,
  toggleTodo,
  deleteTodo,
  editTodo,
  startEditing,
  originalText,
  setTodos,
}: Props) {
  return (
    <div className="todo-list-container">
      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            startEditing={startEditing}
            originalText={originalText}
            setTodos={setTodos}
          />
        ))}
      </ul>
    </div>
  )
}
export default TodoList
