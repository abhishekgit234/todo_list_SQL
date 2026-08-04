import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import SearchBar from "../components/SearchBar";
import TodoStats from "../components/TodoStats";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { useEffect } from "react";
import { getTodos } from "../services/todoService";
import { deleteTodo } from "../services/todoService";
import { updateTodo } from "../services/todoService";
import { deleteAllTodo } from "../services/todoService";



function Home() {
    const [todos, setTodos] = useState([]);
    const [editingTodo, setEditingTodo] = useState(null);
    const [search, setSearch] = useState("");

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
                completed: !todo.completed,
                is_pinned: todo.is_pinned
            });
            await fetchTodos();

        } catch (error) {
            console.error(error)

        }

    }
    const handlePinTodo = async (todo) => {

        try {


            await updateTodo(todo.id, {
                title: todo.title,
                completed: todo.completed,
                is_pinned: !todo.is_pinned

            })

            await fetchTodos()
        } catch (error) {
            console.error(error)
        }
    }
    const handleDeleteAll = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete all todos?"
        );

        if (!confirmed) return;

        try {
            await deleteAllTodo();
            await fetchTodos();
        } catch (error) {
            console.error(error);
        }
    };

    console.log(todos.is_pinned)
    const importantTodos = todos.filter(todo => todo.is_pinned)
    console.log(importantTodos)
    //for search bar
    const filteredTodos = todos.filter((todo) =>

        todo.title.toLowerCase().includes(search.toLowerCase())
    )

    const filteredImpTodos = importantTodos.filter((todo) =>

        todo.title.toLowerCase().includes(search.toLowerCase())

    )



    //creating variable for stastics




    return (
        <div className="min-h-screen bg-slate-100">
            <Navbar />
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-center pt-10 text-blue-500">
                    Todo App
                </h1>
                <button className="bg-black text-white p-2 rounded-xl w-fit m-4 hover:bg-gray-700" onClick={() => handleDeleteAll()}>delete all</button>

                <SearchBar search={search} setSearch={setSearch} />

                <TodoForm fetchTodos={fetchTodos} editingTodo={editingTodo} clearEditing={clearEditing} />
                <TodoStats todos={todos} />
                {importantTodos.length > 0 && (
                    <>
                        <h2 className="text-blue-500 m-3 text-3xl">⭐ Important</h2>
                        <TodoList todos={filteredImpTodos} handleDelete={handleDelete} handleEdit={handleEdit} handleToggleCompleted={handleToggleCompleted} handlePinTodo={handlePinTodo} />


                    </>
                )

                }
                <h2 className="text-blue-500 m-3 text-3xl">📋 All Todos</h2>

                <TodoList todos={filteredTodos} handleDelete={handleDelete} handleEdit={handleEdit} handleToggleCompleted={handleToggleCompleted} handlePinTodo={handlePinTodo} />

            </div>
        </div>

    );
}
export default Home;