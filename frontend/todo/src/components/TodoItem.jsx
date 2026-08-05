import { motion } from "framer-motion";
import { Trash2, Edit3, Pin } from "lucide-react";

function TodoItem({ todo, handleDelete, handleEdit, handleToggleCompleted, handlePinTodo }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
            className={`glass-panel rounded-2xl p-4 flex items-center justify-between gap-4 mb-3 border ${todo.is_pinned
                ? "border-yellow-500/30 shadow-lg shadow-yellow-500/2 bg-yellow-500/2"
                : "border-white/5"
                } transition-all duration-300`}
        >
            <div className="flex items-center gap-3.5 flex-1 min-w-0">
                <label className="relative flex items-center justify-center cursor-pointer group shrink-0">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => handleToggleCompleted(todo)}
                        className="sr-only"
                    />
                    <motion.div
                        whileTap={{ scale: 0.9 }}
                        className={`w-6 h-6 rounded-xl border flex items-center justify-center transition-all duration-300 ${todo.completed
                            ? "bg-linear-to-r from-teal-400 to-cyan-500 border-transparent text-white"
                            : "border-white/20 group-hover:border-teal-400/50 bg-white/3"
                            }`}
                    >
                        {todo.completed && (
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </motion.div>
                </label>

                <div className="min-w-0 flex-1">
                    <h3 className={`text-[15px] font-semibold tracking-tight transition-all duration-300 truncate ${todo.completed
                        ? "text-gray-500 line-through decoration-1"
                        : "text-gray-100"
                        }`}>
                        {todo.title}
                    </h3>
                    <span className={`inline-block text-[9px] uppercase font-bold tracking-wider mt-0.5 px-1.5 py-0.5 rounded-md ${todo.completed
                        ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                        : "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                        }`}>
                        {todo.completed ? "Completed" : "Pending"}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handlePinTodo(todo)}
                    className={`p-2 rounded-xl transition-all duration-300 cursor-pointer border ${todo.is_pinned
                        ? "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
                        : "bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10"
                        }`}
                    title={todo.is_pinned ? "Unpin task" : "Pin task"}
                >
                    <Pin size={15} className={todo.is_pinned ? "fill-yellow-400 rotate-45" : ""} />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleEdit(todo)}
                    className="p-2 rounded-xl bg-white/5 text-gray-400 border border-white/5 hover:text-teal-400 hover:border-teal-500/30 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    title="Edit task"
                >
                    <Edit3 size={15} />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleDelete(todo.id)}
                    className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:text-red-300 hover:border-red-500/40 hover:bg-red-500/20 transition-all duration-300 cursor-pointer"
                    title="Delete task"
                >
                    <Trash2 size={15} />
                </motion.button>
            </div>
        </motion.div>
    );
}

export default TodoItem;