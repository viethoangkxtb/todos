import { useState, useRef } from 'react'
import './index.css'

interface Todo {
  id: string
  text: string
  completed: boolean
  editing: boolean
}

type Filter = 'all' | 'active' | 'completed'

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: '123123', completed: true, editing: false },
    { id: '2', text: '123123', completed: true, editing: false },
    { id: '3', text: '12312312', completed: false, editing: false },
    { id: '4', text: '123123123', completed: false, editing: false },
  ])
  const [filter, setFilter] = useState<Filter>('all')
  const [inputExpanded, setInputExpanded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [originalText, setOriginalText] = useState<string>('')

  const allCompleted = todos.length > 0 && todos.every(todo => todo.completed)

  const addTodo = (text: string) => {
    if (text.trim().length <= 1) {
      return
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      editing: false,
    }
    setTodos([...todos, newTodo])
    return true
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id: string, newText: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText, editing: false } : todo
      )
    )
  }

  const startEditing = (id: string, textEdit1: string) => {
    setOriginalText(textEdit1)
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, editing: true }
          : { ...todo, editing: false }
      )
    )
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const remainingCount = todos.filter(todo => !todo.completed).length

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const ok = addTodo(e.currentTarget.value)
      if (ok) {
        e.currentTarget.value = '' // ✅ chỉ clear khi add thành công
      }
    }
  }

  const handleEditKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    id: string
  ) => {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value.trim()
      if (value.length <= 1) {
        return
      }
      editTodo(id, value)
      e.currentTarget.blur()
    }
  }

  const handleEditBlur = (e: React.FocusEvent<HTMLInputElement>, id: string) => {
    const value = e.target.value.trim()
    if (value.length <= 1) {
      // revert về text gốc
      setTodos(
        todos.map(todo =>
          todo.id === id
            ? { ...todo, text: originalText, editing: false }
            : todo
        )
      )
    } else {
      // update với giá trị mới
      setTodos(
        todos.map(todo =>
          todo.id === id ? { ...todo, text: value, editing: false } : todo
        )
      )
    }
  }

  const toggleAll = () => {
    // kiểm tra xem tất cả đã completed chưa
    const allCompleted = todos.every(todo => todo.completed)
    // nếu tất cả completed thì bỏ chọn hết, ngược lại chọn hết
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>todos</h1>
      </header>

      <div className="main">
        <div className="input-container">
          <div
            tabIndex={0}
            className={`chevron ${
              allCompleted ? 'all-completed' : 'not-all-completed'
            }`}
            onClick={e => {
              e.stopPropagation() // ✅ ngăn bubble focus/blur lên cha
              // setInputExpanded(!inputExpanded);
              toggleAll()
            }}
            onFocus={e => {
              e.stopPropagation() // ✅ ngăn container bị coi là focus
            }}
          >
            ❯
          </div>
          <input
            ref={inputRef}
            className={`new-todo ${inputExpanded ? 'expanded' : ''}`}
            placeholder="What needs to be done?"
            onKeyDown={handleKeyDown}
            onFocus={() => setInputExpanded(true)}
            onBlur={() => setInputExpanded(false)}
          />
        </div>

        {todos.length > 0 && (
          <>
            <div className="todo-list-container">
              <ul className="todo-list">
                {filteredTodos.map(todo => (
                  <li
                    key={todo.id}
                    className={`todo-item ${todo.completed ? 'completed' : ''}`}
                  >
                    <div
                      className={`todo-content ${
                        todo.editing ? 'editing' : ''
                      }`}
                    >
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
                          onKeyDown={e => handleEditKeyDown(e, todo.id)}
                          onBlur={e => handleEditBlur(e, todo.id)}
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
                      <button
                        className="delete-btn"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        {/* Nội dung X sẽ được tạo bằng ::before và ::after */}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="footer">
                <span className="todo-count">
                  {remainingCount} item{remainingCount !== 1 ? 's' : ''} left!
                </span>

                <div className="filters">
                  <button
                    className={filter === 'all' ? 'selected' : ''}
                    onClick={() => setFilter('all')}
                  >
                    All
                  </button>
                  <button
                    className={filter === 'active' ? 'selected' : ''}
                    onClick={() => setFilter('active')}
                  >
                    Active
                  </button>
                  <button
                    className={filter === 'completed' ? 'selected' : ''}
                    onClick={() => setFilter('completed')}
                  >
                    Completed
                  </button>
                </div>

                <button className="clear-completed" onClick={clearCompleted}>
                  Clear completed
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* <div className="info">
        <p>Double-click to edit a todo</p>
        <p>Created by the TodoMVC Team</p>
        <p>Part of TodoMVC</p>
      </div> */}
    </div>
  )
}

export default App
