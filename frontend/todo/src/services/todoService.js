import axios from "axios";
const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const getTodos = () => {
    return api.get("/todos");
}

export const createTodo = (todo) => {
    return api.post("/todos", todo);
}
export const updateTodo = (id, todo) => {
    return api.put(`/todos/${id}`, todo)
}

export const deleteTodo = (id) => {
    return api.delete(`/todos/${id}`)
}
export const deleteAllTodo = () => {
    return api.delete("/todos");
}