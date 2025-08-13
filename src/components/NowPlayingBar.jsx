import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";

const NowPlayingBar = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    const audioRef = useRef(null);

    const currentTrack = {
        title: "Lofi Chill Beats",
        artist: "Various Artists",
        cover:
            "https://i.scdn.co/image/ab67706f00000002b263e3d98918779e927c5fa2",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    };

    const handlePlayPause = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }

        setIsPlaying(!isPlaying);
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-900 border-t border-zinc-800 text-white flex items-center justify-between px-4 z-50">
            {/* Track Info */}
            <div className="flex items-center gap-4">
                <img
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    className="w-14 h-14 object-cover rounded-md"
                />
                <div>
                    <h3 className="text-sm font-semibold">{currentTrack.title}</h3>
                    <p className="text-xs text-gray-400">{currentTrack.artist}</p>
                </div>
            </div>

            {/* Player Controls */}
            <div>
                <button
                    onClick={handlePlayPause}
                    className="bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-full"
                >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
            </div>

            {/* Hidden Audio Element */}
            <audio ref={audioRef} src={currentTrack.url} />
        </div>
    );
};

export default NowPlayingBar;
