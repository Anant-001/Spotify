import { useParams } from "react-router-dom";

const Playlist = () => {
    const { id } = useParams();

    return (
        <div className="p-6 text-white bg-gradient-to-b from-gray-900 to-black w-full">
            <h1 className="text-3xl font-bold">Playlist ID: {id}</h1>
        </div>
    );
};

export default Playlist;
