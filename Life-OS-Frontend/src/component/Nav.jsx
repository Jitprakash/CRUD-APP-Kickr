import {useNavigate} from "react-router-dom";

const Nav = () => {
    const navigate = useNavigate();

    const userName = localStorage.getItem("userName");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        navigate("/login");
    };

    return (
        <nav
            className="bg-[#e8e8e4] px-2 py-1 w-full h-[7vh] border-b-blue-500 border-b-2 flex justify-between items-center">
            <div className="left h-full px-2 flex items-center gap-1">
                <img src="/logo.png" alt="" className="h-full w-auto object-contain"/>
                <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                    Life-OS
                </h1>
            </div>

            <div className="flex items-center gap-3 pr-4">
                <h1 className="text-xl font-bold">
                    Hi {userName || "User"}
                </h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Nav;
