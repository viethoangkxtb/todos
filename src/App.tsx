import { use, useEffect, useState } from 'react'
import './App.css'

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState<string>("all")
  const [filledTodos, setFilledTodos] = useState<Todo[]>([]);

  function addTodo () {
    if (task.trim() === "") {
      return;
    }

    setTodos([...todos, {id: Date.now(), text: task, completed: false}])
    setTask("")
  }

  function toggleTodo (id: number) {
    setTodos(
      todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)
    )
  }

  function deleteTodo(id: number) {
    setTodos(
      todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)
    )
  }

  function clearCompleted () {
    setTodos(todos.filter(todo => !todo.completed))
  }

  useEffect(() => {
    setFilledTodos(todos.filter(todo => {
      if (filter === "active") {
        return !todo.completed
      }
      if (filter === "completed") {
        return !todo.completed
      }
      return true
    }))
  }, [filter, todos])
  
  return (
    <>
      <div>
        <h1>todos</h1>
        <div>
          <input 
            type="text"
            placeholder='What needs to be done?'
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTodo}>Submit</button>
        </div>
        <div>
          <ul>
            {filledTodos.map((item) => (
              <li>
                <input type="checkbox" placeholder='checkbox' />
                <span>{item.text}</span>
                <button>delete</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <button onClick={() => setFilter("all")}>all</button>
          <button onClick={() => setFilter("active")}>active</button>
          <button onClick={() => setFilter("completed")}>completed</button>
        </div>
      </div>      
    </>
  )
}

export default App
