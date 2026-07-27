import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { useState } from "react";
import { useEffect } from "react";
import { getTodos } from "../services/todoService";
import { deleteTodo } from "../services/todoService";
import { updateTodo } from "../services/todoService";

function Home() {
    const [todos, setTodos] = useState([]);
    const [editingTodo, setEditingTodo] = useState(null);
    const fetchTodos = async () => {
        try {
            const response = await getTodos();
            setTodos(response.data.data);
        } catch (error) {
            console.error(error);
        }

    }
    const handleDelete = async (id) => {

        try {

            await deleteTodo(id);

            await fetchTodos();

        } catch (error) {

            console.error(error);

        }

    };

    const handleEdit = (todo) => {
        setEditingTodo(todo);

    }
    const clearEditing = () => {
        setEditingTodo(null);

    }

    useEffect(() => {
        fetchTodos();

    }, [])
    const handleToggleCompleted = async (todo) => {
        try {
            await updateTodo(todo.id, {
                title: todo.title,
                completed: !todo.completed
            });
            await fetchTodos();

        } catch (error) {
            console.error(error)

        }

    }

    return (
        <div className="min-h-screen bg-slate-100">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-center pt-10 text-blue-500">
                    Todo App
                </h1>
                <TodoForm fetchTodos={fetchTodos} editingTodo={editingTodo} clearEditing={clearEditing} />
                <div className="mt-6">
                    <TodoList todos={todos} handleDelete={handleDelete} handleEdit={handleEdit} handleToggleCompleted={handleToggleCompleted} />
                </div>
            </div>
        </div>

    );
}
export default Home;