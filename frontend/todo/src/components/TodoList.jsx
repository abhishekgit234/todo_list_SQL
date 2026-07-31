import TodoItem from "./TodoItem"
function TodoList({ todos, handleDelete, handleEdit, handleToggleCompleted }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md text-blue-500">
            {todos.length === 0 ? (<p>no todos found</p>) :
                (
                    todos.map((todo) => (

                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            handleDelete={handleDelete}
                            handleEdit={handleEdit}
                            handleToggleCompleted={handleToggleCompleted}
                        />

                    ))
                )}
        </div>
    )

}
export default TodoList