import { useState, useEffect, useRef } from "react";
import { createTodo, updateTodo } from "../services/todoService";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { PlusCircle, Save, XCircle } from "lucide-react";

function TodoForm({ fetchTodos, editingTodo, clearEditing }) {
  const [title, setTitle] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      inputRef.current?.focus();
    }
  }, [editingTodo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a task title");
      return;
    }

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
        toast.success("Task updated successfully!");
      } else {
        await createTodo({ title });
        toast.success("Task added successfully!");
      }
      await fetchTodos();
      setTitle("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save task. Please try again.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="glass-panel rounded-2xl p-5 mb-6"
    >
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="What needs to be done?"
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 glass-input text-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500/50"
          />

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 sm:flex-none bg-linear-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 transition text-white px-5 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-teal-500/20"
              type="submit"
            >
              {editingTodo ? <Save size={16} /> : <PlusCircle size={16} />}
              <span>{editingTodo ? "Update" : "Add Task"}</span>
            </motion.button>

            {editingTodo && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  clearEditing();
                  setTitle("");
                  toast.success("Editing cancelled");
                }}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition text-gray-300 px-4 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                type="button"
              >
                <XCircle size={16} />
                <span>Cancel</span>
              </motion.button>
            )}
          </div>
        </div>
      </form>
    </motion.div>
  );
}

export default TodoForm;