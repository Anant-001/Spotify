import { createContext, useContext, useState, useRef } from "react";

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
    const audioRef = useRef(null);
    const [track, setTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const playTrack = (newTrack) => {
        setTrack(newTrack);
        setIsPlaying(true);
        // Delay needed to allow <audio> to mount
        setTimeout(() => {
            audioRef.current?.play();
        }, 100);
    };

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current?.pause();
            setIsPlaying(false);
        } else {
            audioRef.current?.play();
            setIsPlaying(true);
        }
    };

    return (
        <PlayerContext.Provider
            value={{ track, isPlaying, playTrack, togglePlay, audioRef }}
        >
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => useContext(PlayerContext);
