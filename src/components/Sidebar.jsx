import { Link, useLocation } from "react-router-dom";
import { Home, Search, Library } from "lucide-react";

const Sidebar = () => {
    const { pathname } = useLocation();

    const navLinks = [
        { name: "Home", icon: <Home />, path: "/" },
        { name: "Search", icon: <Search />, path: "/search" },
        { name: "Your Library", icon: <Library />, path: "/library" },
    ];

    return (
        <aside className="w-60 bg-black text-gray-300 p-5 flex flex-col gap-6">
            <h1 className="text-white text-2xl font-bold mb-2">🎵 Spotify</h1>

            <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        to={link.path}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all hover:bg-zinc-800 ${
                            pathname === link.path ? "bg-zinc-800 text-white" : ""
                        }`}
                    >
                        {link.icon}
                        <span>{link.name}</span>
                    </Link>
                ))}
            </nav>

            <hr className="border-zinc-700 my-4" />

            <div className="text-sm text-zinc-400">
                <p>Playlists</p>
                <ul className="mt-2 space-y-2">
                    <li className="hover:text-white cursor-pointer">Liked Songs</li>
                    <li className="hover:text-white cursor-pointer">Top 2025</li>
                    <li className="hover:text-white cursor-pointer">Daily Mix</li>
                </ul>
            </div>
        </aside>
    );
};

export default Sidebar;
