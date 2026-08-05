import TodoItem from "./TodoItem";
import { motion, AnimatePresence } from "framer-motion";

function TodoList({ todos, handleDelete, handleEdit, handleToggleCompleted, handlePinTodo }) {
    return (
        <div className="my-2">
            <AnimatePresence mode="popLayout">
                {todos.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="glass-panel p-8 text-center rounded-2xl border border-white/5"
                    >
                        <p className="text-gray-400 font-medium text-sm">
                            No tasks found.
                        </p>
                    </motion.div>
                ) : (
                    <div className="flex flex-col">
                        {todos.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                handleDelete={handleDelete}
                                handleEdit={handleEdit}
                                handleToggleCompleted={handleToggleCompleted}
                                handlePinTodo={handlePinTodo}
                            />
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default TodoList;