import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("todos")) ||
      [];

    setTodos(data);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      {
        id: Date.now(),
        text,
        completed: false,
      },
      ...todos,
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter(
        (todo) => todo.id !== id
      )
    );
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed:
                !todo.completed,
            }
          : todo
      )
    );
  };

  const editTodo = (
    id,
    updatedText
  ) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: updatedText,
            }
          : todo
      )
    );
  };

  const filteredTodos =
    todos.filter((todo) =>
      todo.text
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-center text-4xl font-bold mb-8">
        Todo Dashboard
      </h1>

      <TodoForm addTodo={addTodo} />

      <input
        type="text"
        placeholder="Search Todo..."
        className="w-full border p-3 rounded-lg mt-5"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default Home;