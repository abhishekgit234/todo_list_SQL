import { Eye, EyeOff, User, Mail, Lock, UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            await register(formData);
            setFormData({
                name: "",
                email: "",
                password: ""
            });
            toast.success("Account created successfully! You can now log in.");
            navigate("/login");
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
            {/* Background glowing spheres */}
            <div className="glow-mesh" />

            <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md glass-panel rounded-2xl p-8 relative z-10"
            >
                <div className="text-center mb-8">
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-400 mb-4 border border-teal-500/20"
                    >
                        <UserPlus size={28} />
                    </motion.div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">
                        Create Account
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm">
                        Join us today to manage your tasks effectively.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    autoComplete="off"
                >
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">
                            Full Name
                        </label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                                <User size={18} />
                            </span>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="glass-input text-gray-100 w-full rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-teal-500/50"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">
                            Email Address
                        </label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                                <Mail size={18} />
                            </span>
                            <input
                                type="email"
                                autoComplete="off"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="name@example.com"
                                className="glass-input text-gray-100 w-full rounded-xl pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-teal-500/50"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-300">
                            Password
                        </label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                                <Lock size={18} />
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                autoComplete="off"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="glass-input text-gray-100 w-full rounded-xl pl-11 pr-12 py-3 text-sm focus:ring-2 focus:ring-teal-500/50"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-200 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        disabled={loading}
                        className="w-full rounded-xl bg-linear-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 transition text-white py-3.5 font-semibold text-sm shadow-lg shadow-teal-500/20 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                <span>Creating Account...</span>
                            </>
                        ) : (
                            <>
                                <UserPlus size={18} />
                                <span>Create Account</span>
                            </>
                        )}
                    </motion.button>
                </form>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    Already have an account?
                    <Link
                        to="/login"
                        className="ml-2 text-teal-400 hover:text-teal-300 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}

export default Register;