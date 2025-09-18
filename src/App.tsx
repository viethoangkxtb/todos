import { useState, useRef } from 'react'
import './index.css'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import Footer from './components/Footer'

export interface Todo {
  id: string
  text: string
  completed: boolean
  editing: boolean
}

export type Filter = 'all' | 'active' | 'completed'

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
    if (text.trim().length <= 1) return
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

  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed)
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })))
  }

  return (
    <div className="app">
      <Header />
      <div className="main">
        <TodoInput
          addTodo={addTodo}
          toggleAll={toggleAll}
          allCompleted={allCompleted}
          inputExpanded={inputExpanded}
          setInputExpanded={setInputExpanded}
          inputRef={inputRef}
          hasTodos={todos.length > 0}
        />

        {todos.length > 0 && (
          <>
            <TodoList
              todos={filteredTodos}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
              startEditing={startEditing}
              originalText={originalText}
              setTodos={setTodos}
            />
            <Footer
              filter={filter}
              setFilter={setFilter}
              remainingCount={remainingCount}
              clearCompleted={clearCompleted}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default App
