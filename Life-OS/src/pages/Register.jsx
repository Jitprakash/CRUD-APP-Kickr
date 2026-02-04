import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import api from "../api/api";
import {toast} from "react-toastify";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!name || !email || !password) {
            toast.error("All fields are required");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {
            await api.post("/auth/register", {
                name,
                email,
                password,
            });

            toast.success("Registered successfully! Please login.");
            navigate("/login");
        } catch (err) {
            console.error(err);
            toast.error("User already exists or error occurred");
        }
    };

    return (
        <div className="h-screen flex justify-center items-center">
            <form
                onSubmit={handleRegister}
                className="p-5 bg-green-100 rounded-xl flex flex-col gap-3 w-80"
            >
                <h1 className="text-3xl font-bold">Register</h1>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-2 py-1 bg-green-200 rounded-lg"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-2 py-1 bg-green-200 rounded-lg"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-2 py-1 bg-green-200 rounded-lg"
                />

                <button className="bg-green-600 text-white px-3 py-1 rounded">
                    Register
                </button>

                <p className="text-sm">
                    Already have account?{" "}
                    <Link to="/login" className="text-green-700 underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
