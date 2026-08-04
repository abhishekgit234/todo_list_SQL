import api from "./api";

export const register = (data) => {
    return api.post("/auth/register", data);
}
export const loginUser = (data) => {
    return api.post("/auth/login", data);
}

export const getUsers = () => {
    return api.get("/auth/me",)
}