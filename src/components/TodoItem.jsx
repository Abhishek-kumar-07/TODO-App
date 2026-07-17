import {
  FaTrash,
  FaEdit,
  FaSave,
} from "react-icons/fa";
import { useState } from "react";

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo,
}) {
  const [editing, setEditing] =
    useState(false);

  const [text, setText] =
    useState(todo.text);

  const saveTodo = () => {
    editTodo(todo.id, text);
    setEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between mt-4">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() =>
            toggleTodo(todo.id)
          }
        />

        {editing ? (
          <input
            value={text}
            onChange={(e) =>
              setText(
                e.target.value
              )
            }
            className="border p-2"
          />
        ) : (
          <span
            className={
              todo.completed
                ? "line-through text-gray-500"
                : ""
            }
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {editing ? (
          <button
            onClick={saveTodo}
            className="text-green-600"
          >
            <FaSave />
          </button>
        ) : (
          <button
            onClick={() =>
              setEditing(true)
            }
            className="text-blue-600"
          >
            <FaEdit />
          </button>
        )}

        <button
          onClick={() =>
            deleteTodo(todo.id)
          }
          className="text-red-600"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;