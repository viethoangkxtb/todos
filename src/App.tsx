import { useEffect, useState } from 'react'
import './App.css'

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [filledTodos, setFilledTodos] = useState<Todo[]>([]);

  function addTodo() {
    if (task.trim() === "") {
      return;
    }
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function clearCompleted() {
    setTodos(todos.filter(todo => !todo.completed));
  }

  useEffect(() => {
    setFilledTodos(
      todos.filter(todo => {
        if (filter === "active") {
          return !todo.completed;
        }
        if (filter === "completed") {
          return todo.completed;
        }
        return true;
      })
    );
  }, [filter, todos]);

  return (
    <div>
      <h1>todos</h1>
      <div>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={e => setTask(e.target.value)}
        />
        <button onClick={addTodo}>Submit</button>
      </div>
      <div>
        <ul>
          {filledTodos.map(item => (
            <li key={item.id}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleTodo(item.id)}
                placeholder='checkbox'
              />
              <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
                {item.text}
              </span>
              <button onClick={() => deleteTodo(item.id)}>delete</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <button onClick={() => setFilter("all")}>all</button>
        <button onClick={() => setFilter("active")}>active</button>
        <button onClick={() => setFilter("completed")}>completed</button>
        <button onClick={clearCompleted}>clear completed</button>
      </div>
    </div>
  );
}

export default App;
