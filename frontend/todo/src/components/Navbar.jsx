import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { LogOut, ClipboardList } from "lucide-react";
import toast from "react-hot-toast";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
    };

    const getInitials = (name) => {
        if (!name) return "U";
        const parts = name.trim().split(" ");
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.slice(0, 2).toUpperCase();
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel flex items-center justify-between px-6 py-4 rounded-2xl mb-8 relative z-20"
        >
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                    <ClipboardList size={22} />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">
                    TaskFlow
                </h1>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-teal-400 to-cyan-600 flex items-center justify-center font-bold text-white text-sm shadow-md shadow-teal-500/20">
                        {getInitials(user?.name)}
                    </div>
                    <div className="text-left hidden md:block">
                        <p className="font-semibold text-sm text-gray-100 leading-tight">
                            {user?.name}
                        </p>
                        <p className="text-xs text-gray-400">
                            {user?.email}
                        </p>
                    </div>
                </div>

                <span className="h-6 w-px bg-white/10 hidden sm:block" />

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-400 p-2.5 rounded-xl transition flex items-center justify-center gap-2 text-sm font-medium cursor-pointer"
                >
                    <LogOut size={16} />
                    <span className="hidden sm:inline">Logout</span>
                </motion.button>
            </div>
        </motion.nav>
    );
}

export default Navbar;