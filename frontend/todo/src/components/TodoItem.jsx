function TodoItem({ todo, handleDelete, handleEdit, handleToggleCompleted, handlePinTodo }) {

    return (

        <div className="bg-gray-300 rounded-xl shadow-md p-4 flex justify-between items-center m-2">

            <div>

                <h3 className="text-lg font-semibold">
                    <input type="checkbox" checked={todo.completed} onChange={() => handleToggleCompleted(todo)} className="m-1 " />
                    {todo.title}
                </h3>

                <p className="text-sm text-gray-500">
                    Status :
                    {todo.completed ? " Completed" : " Pending"}
                </p>

            </div>

            <div className="flex gap-2">
                <button
                    className="bg-blue-400 text-white px-3 py-2 rounded-lg hover:bg-blue-600"
                    onClick={() => {

                        handlePinTodo(todo)
                    }}
                >
                    {todo.is_pinned ? "📌" : "📍"}
                </button>

                <button
                    className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
                    onClick={() => handleEdit(todo)}

                >
                    Edit
                </button>

                <button
                    className="bg-red-500 text-white px-3 py-2 rounded-lg"
                    onClick={() => handleDelete(todo.id)}
                >
                    Delete
                </button>

            </div>

        </div>

    );

}

export default TodoItem;