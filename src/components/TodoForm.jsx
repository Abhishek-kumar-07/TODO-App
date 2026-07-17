import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] =
    useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addTodo(text);

    setText("");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Add New Todo"
        className="flex-1 border p-3 rounded-lg"
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
      />

      <button className="bg-blue-600 text-white px-6 rounded-lg">
        Add
      </button>
    </form>
  );
}

export default TodoForm;