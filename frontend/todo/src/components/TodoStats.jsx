function TodoStats({ todos }) {
    const totalTodo = todos.length;
    const completedTodos = todos.filter((todo) => todo.completed).length;
    const pendingTodos = todos.filter((todo) => !todo.completed).length;
    const important = todos.filter((todo) => todo.is_pinned).length;

    console.log("totalTodos", totalTodo);
    console.log("completed", completedTodos);
    console.log("pending", pendingTodos);
    console.log("important", important)
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">

            <div className="bg-white shadow-md rounded-xl p-4 text-center">
                <h3 className="text-gray-500 text-sm font-medium">
                    📋 Total
                </h3>

                <p className="text-3xl font-bold text-blue-600 mt-2">
                    {totalTodo}
                </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-4 text-center">
                <h3 className="text-gray-500 text-sm font-medium">
                    ✅ Completed
                </h3>

                <p className="text-3xl font-bold text-green-600 mt-2">
                    {completedTodos}
                </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-4 text-center">
                <h3 className="text-gray-500 text-sm font-medium">
                    ⏳ Pending
                </h3>

                <p className="text-3xl font-bold text-yellow-500 mt-2">
                    {pendingTodos}
                </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-4 text-center">
                <h3 className="text-gray-500 text-sm font-medium">
                    ⭐ Important
                </h3>

                <p className="text-3xl font-bold text-red-500 mt-2">
                    {important}
                </p>
            </div>

        </div>
    )

}

export default TodoStats