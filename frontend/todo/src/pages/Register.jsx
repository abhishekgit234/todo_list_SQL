import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";


function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))

    }
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            setLoading(true);
            const result = await register(formData);
            console.log(result.data)
            setFormData({
                name: "",
                email: "",
                password: ""
            });
            navigate("/login")


        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }






    }

    return (

        <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Create Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome! Let's get you started.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    autoComplete="off"
                >

                    <div>

                        <label className="block mb-2 font-medium text-gray-700">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className=" text-blue-500 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                        />

                    </div>

                    <div>

                        <label className="block mb-2 font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            autoComplete="off"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@gmail.com"
                            className=" text-blue-500 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                        />

                    </div>

                    <div className="relative">

                        <label className="block mb-2 font-medium text-gray-700">
                            Password
                        </label>

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            autoComplete="off"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className=" text-blue-500 w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-11.5 text-gray-500 hover:text-black"
                        >

                            {
                                showPassword
                                    ?
                                    <EyeOff size={20} />
                                    :
                                    <Eye size={20} />
                            }

                        </button>

                    </div>



                    <button
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white py-3 font-semibold disabled:opacity-50"
                    >

                        {
                            loading
                                ?
                                "Creating Account..."
                                :
                                "Create Account"
                        }

                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">

                    Already have an account?

                    <Link
                        to="/login"
                        className="ml-2 text-blue-600 hover:underline font-medium"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;