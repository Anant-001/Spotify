import Sidebar from "./components/Sidebar";
import NowPlayingBar from "./components/NowPlayingBar";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Playlist from "./pages/Playlist";
import Login from "./pages/Login";
import Search from "./pages/Search";

const App = () => {
    return (
        <BrowserRouter>
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Navbar />
                    <div className="flex-1 overflow-y-auto bg-neutral-900">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/playlist/:id" element={<Playlist />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/search" element={<Search />} />
                        </Routes>
                    </div>
                </div>
            </div>
            <NowPlayingBar />
        </BrowserRouter>
    );
};

export default App;
