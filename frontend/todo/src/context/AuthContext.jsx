import { createContext, useEffect, useState } from "react";
import { useContext } from "react";
export const AuthContext = createContext();
import { getUsers } from "../services/authService";
function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchUsers() {
            try {
                const response = await getUsers();
                setUser(response.data.user)



            } catch (error) {

                console.error(error);

                logout();

            } finally {

                setLoading(false);

            }

        }

        if (token) {

            fetchUsers();

        } else {

            setLoading(false);



        }
    }, [token])
    const login = (token) => {
        localStorage.setItem("token", token);

        setToken(token)

    }
    const logout = (token) => {
        localStorage.removeItem("token");
        setToken(null)
    }

    const isAuthenticated = !!token; //token?true:false;
    return (



        <AuthContext.Provider
            value={{
                token,
                loading,
                user,

                login,
                logout,
                isAuthenticated
            }}

        >
            {children}
        </AuthContext.Provider>
    )
}
export function useAuth() {

    return useContext(AuthContext);

}




export default AuthProvider