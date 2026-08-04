import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PublicRoute({ children }) {
    // const token = localStorage.getItem("token")
    const { isAuthenticated, loading } = useAuth();

    if (loading) {

        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
            </div>
        )

    }
    if (isAuthenticated) {
        return <Navigate to="/Home" replace />
    }
    return children

}

export default PublicRoute