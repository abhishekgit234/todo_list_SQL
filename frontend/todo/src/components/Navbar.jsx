import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        // navigate("/login");

    };

    return (

        <nav className="flex items-center justify-between bg-white shadow-md px-6 py-4 rounded-xl mb-6">

            <h1 className="text-2xl font-bold text-blue-600">
                📝 Todo App
            </h1>

            <div className="flex items-center gap-4">

                <div className="text-right">

                    <p className="font-semibold">
                        {user?.name}
                    </p>

                    <p className="text-sm text-gray-500">
                        {user?.email}
                    </p>

                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;