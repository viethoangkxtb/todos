import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface Props {
  item: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  updateTodo: (id: number, newText: string) => void;
}

export default function TodoItem({ item, toggleTodo, updateTodo, deleteTodo }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      updateTodo(item.id, editText);
      setIsEditing(false);
    }
    if (e.key === "Escape") {
      setEditText(item.text);
      setIsEditing(false);
    }
  };

  return (
    <li className="group flex items-center px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
      <div className="flex items-center w-full">
        <div className="relative mr-4">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => toggleTodo(item.id)}
            className="w-6 h-6 rounded-full border-2 border-gray-300 appearance-none checked:bg-green-500 checked:border-green-500 cursor-pointer relative"
            placeholder="edit"
          />
          {item.completed && (
            <svg
              className="absolute top-1 left-1 w-4 h-4 text-white pointer-events-none"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={() => {
              updateTodo(item.id, editText);
              setIsEditing(false);
            }}
            onKeyDown={handleKeyPress}
            className="flex-1 text-lg px-2 py-1 border-2 border-gray-300 rounded focus:outline-none focus:border-red-400"
            autoFocus
            placeholder="edit"
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            className={`flex-1 text-lg cursor-pointer ${
              item.completed ? "line-through text-gray-400" : "text-gray-700"
            }`}
          >
            {item.text}
          </span>
        )}

        <button
          onClick={() => deleteTodo(item.id)}
          className="ml-4 text-red-400 hover:text-red-600 text-2xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-8 h-8 flex items-center justify-center"
        >
          ×
        </button>
      </div>
    </li>
  );
}
