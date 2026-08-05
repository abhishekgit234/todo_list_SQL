import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import SearchBar from "../components/SearchBar";
import TodoStats from "../components/TodoStats";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { getTodos, deleteTodo, updateTodo, deleteAllTodo } from "../services/todoService";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Trash2, Star, ClipboardList } from "lucide-react";

function Home() {
    const [todos, setTodos] = useState([]);
    const [editingTodo, setEditingTodo] = useState(null);
    const [search, setSearch] = useState("");
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const fetchTodos = async () => {
        try {
            const response = await getTodos();
            setTodos(response.data.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load tasks. Check connection.");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTodo(id);
            toast.success("Task deleted successfully");
            await fetchTodos();
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete task.");
        }
    };

    const handleEdit = (todo) => {
        setEditingTodo(todo);
    };

    const clearEditing = () => {
        setEditingTodo(null);
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleToggleCompleted = async (todo) => {
        try {
            await updateTodo(todo.id, {
                title: todo.title,
                completed: !todo.completed,
                is_pinned: todo.is_pinned
            });
            toast.success(todo.completed ? "Task set to pending" : "Task completed!");
            await fetchTodos();
        } catch (error) {
            console.error(error);
            toast.error("Failed to update task status.");
        }
    };

    const handlePinTodo = async (todo) => {
        try {
            await updateTodo(todo.id, {
                title: todo.title,
                completed: todo.completed,
                is_pinned: !todo.is_pinned
            });
            toast.success(todo.is_pinned ? "Task unstarred" : "Task starred!");
            await fetchTodos();
        } catch (error) {
            console.error(error);
            toast.error("Failed to update star status.");
        }
    };

    const confirmDeleteAll = async () => {
        setIsDeleteModalOpen(false);
        try {
            await deleteAllTodo();
            toast.success("All tasks deleted successfully!");
            await fetchTodos();
        } catch (error) {
            console.error(error);
            toast.error("Failed to clear tasks.");
        }
    };

    const importantTodos = todos.filter(todo => todo.is_pinned);
    const filteredTodos = todos.filter((todo) =>
        todo.title.toLowerCase().includes(search.toLowerCase())
    );
    const filteredImpTodos = importantTodos.filter((todo) =>
        todo.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="relative min-h-screen py-10 px-4">
            {/* Background glowing spheres */}
            <div className="glow-mesh" />

            <div className="max-w-3xl mx-auto relative z-10">
                <Navbar />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 mt-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight">
                            Task Dashboard
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">
                            Stay organized, focused, and productive.
                        </p>
                    </div>

                    {todos.length > 0 && (
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2" 
                            onClick={() => setIsDeleteModalOpen(true)}
                        >
                            <Trash2 size={16} />
                            <span>Delete All</span>
                        </motion.button>
                    )}
                </div>

                <SearchBar search={search} setSearch={setSearch} />

                <TodoForm fetchTodos={fetchTodos} editingTodo={editingTodo} clearEditing={clearEditing} />
                
                <TodoStats todos={todos} />

                {importantTodos.length > 0 && (
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-4 mt-6">
                            <span className="flex items-center justify-center p-1.5 rounded-lg bg-yellow-500/15 text-yellow-400 border border-yellow-500/20">
                                <Star size={16} className="fill-yellow-400" />
                            </span>
                            <h2 className="text-lg font-bold text-gray-200 tracking-tight">
                                Pinned Tasks
                            </h2>
                        </div>
                        <TodoList 
                            todos={filteredImpTodos} 
                            handleDelete={handleDelete} 
                            handleEdit={handleEdit} 
                            handleToggleCompleted={handleToggleCompleted} 
                            handlePinTodo={handlePinTodo} 
                        />
                    </div>
                )}

                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4 mt-6">
                        <span className="flex items-center justify-center p-1.5 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <ClipboardList size={16} />
                        </span>
                        <h2 className="text-lg font-bold text-gray-200 tracking-tight">
                            All Tasks
                        </h2>
                    </div>
                    <TodoList 
                        todos={filteredTodos} 
                        handleDelete={handleDelete} 
                        handleEdit={handleEdit} 
                        handleToggleCompleted={handleToggleCompleted} 
                        handlePinTodo={handlePinTodo} 
                    />
                </div>
            </div>

            {/* Custom confirmation dialog modal */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Backdrop overlay */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsDeleteModalOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
                        />
                        {/* Modal dialog card */}
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 15 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 15 }}
                            transition={{ type: "spring", duration: 0.4 }}
                            className="w-full max-w-sm glass-panel rounded-2xl p-6 relative z-10 border border-red-500/20"
                        >
                            <h3 className="text-lg font-bold text-white mb-2">Delete All Tasks?</h3>
                            <p className="text-sm text-gray-400 mb-6">
                                This action cannot be undone. Are you sure you want to clear all tasks in your account?
                            </p>
                            <div className="flex gap-3 justify-end">
                                <button 
                                    onClick={() => setIsDeleteModalOpen(false)}
                                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:text-white transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={confirmDeleteAll}
                                    className="bg-red-500 hover:bg-red-600 transition text-white px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                                >
                                    Clear All
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default Home;