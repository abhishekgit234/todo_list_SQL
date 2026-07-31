import { useState } from "react";
import { createTodo, updateTodo } from "../services/todoService";
import { useEffect } from "react";
import { useRef } from "react";

function TodoForm({ fetchTodos, editingTodo, clearEditing }) {

  const [title, setTitle] = useState("");
  const inputRef = useRef(null);

  // console.log(editingTodo)
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  useEffect(() => {

    if (editingTodo) {

      setTitle(editingTodo.title);
      inputRef.current.focus();

    }

  }, [editingTodo]);
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!title.trim()) return;

    try {

      if (editingTodo) {

        await updateTodo(
          editingTodo.id,
          {
            title: title,
            completed: editingTodo.completed,
            is_pinned: editingTodo.is_pinned
          }
        );
        clearEditing();

      } else {

        await createTodo({

          title

        });

      }

      await fetchTodos();

      setTitle("");

    } catch (error) {

      console.error(error);

    }

  }


  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <form onSubmit={handleSubmit}>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Enter a todo..."
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-blue-500"
          />

          <button
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition"
            type="submit"
          >
            {editingTodo ? "Update Todo" : "Add Todo"}
          </button>

        </div>

      </form>

    </div>

  );

}

export default TodoForm;