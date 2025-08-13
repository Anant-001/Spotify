import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-40 w-full px-6 py-4 bg-neutral-900/80 backdrop-blur-md flex items-center justify-between border-b border-zinc-800">
            <h2 className="text-xl font-bold text-white">Spotify Clone</h2>

            <div className="flex items-center gap-4">
                {/* Search bar for future */}
                {/* <input
          type="text"
          placeholder="Search..."
          className="bg-zinc-800 px-3 py-1 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none"
        /> */}

                <button
                    onClick={handleLogin}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition"
                >
                    <User size={18} />
                    Login
                </button>
            </div>
        </header>
    );
};

export default Navbar;
