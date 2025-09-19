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
    <div
      className="
        relative border border-[#e6e6e6] border-t-0
        before:content-[''] before:absolute before:z-[-2]
        before:left-2 before:right-2 before:h-[5px] before:-bottom-[10px]
        before:bg-white before:shadow-[0_1px_1px_rgba(0,0,0,0.2)]
        after:content-[''] after:absolute after:z-[-1]
        after:left-1 after:right-1 after:h-[5px] after:-bottom-[6px]
        after:bg-white after:border after:border-[#e6e6e6] after:border-t-0
      "
    >
      <ul className="list-none m-0 p-0">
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
