import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import api from "../api/api";
import {toast} from "react-toastify";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("userName", res.data.name);

            toast.success("Login successful!");
            navigate("/");
        } catch (err) {
            console.error(err);
            toast.error("Invalid email or password");
        }
    };

    return (
        <div className="h-screen flex justify-center items-center">
            <form
                onSubmit={handleLogin}
                className="p-5 bg-blue-100 rounded-xl flex flex-col gap-3 w-80"
            >
                <h1 className="text-3xl font-bold">Login</h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-2 py-1 bg-blue-200 rounded-lg"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-2 py-1 bg-blue-200 rounded-lg"
                />

                <button className="bg-blue-600 text-white px-3 py-1 rounded">
                    Login
                </button>

                <p className="text-sm">
                    New user?{" "}
                    <Link to="/register" className="text-blue-700 underline">
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
