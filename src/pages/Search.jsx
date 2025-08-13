import { useState } from "react";

const mockSearchResults = [
    {
        id: 1,
        title: "Top Hits 2025",
        image: "https://i.scdn.co/image/ab67706f00000002749e78d9d3a430ebf0a78b82",
    },
    {
        id: 2,
        title: "Lo-Fi Chill",
        image: "https://i.scdn.co/image/ab67706f00000002b263e3d98918779e927c5fa2",
    },
    {
        id: 3,
        title: "Mood Booster",
        image: "https://i.scdn.co/image/ab67706f00000002cf9c76bce18a0f0c861a6e80",
    },
    {
        id: 4,
        title: "Relax & Unwind",
        image: "https://i.scdn.co/image/ab67706f000000027ff9c4dd88877e9574f81337",
    },
];

const Search = () => {
    const [query, setQuery] = useState("");

    const filteredResults = mockSearchResults.filter((playlist) =>
        playlist.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="p-6 text-white bg-neutral-900 min-h-screen w-full">
            <h1 className="text-3xl font-bold mb-6">Search</h1>

            <input
                type="text"
                placeholder="What do you want to listen to?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-zinc-800 text-white placeholder-gray-400 focus:outline-none focus:ring focus:ring-green-500 mb-6"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {filteredResults.map((playlist) => (
                    <div
                        key={playlist.id}
                        className="bg-zinc-800 hover:bg-zinc-700 transition rounded-lg p-4 cursor-pointer"
                    >
                        <img
                            src={playlist.image}
                            alt={playlist.title}
                            className="w-full h-40 object-cover rounded-md mb-3"
                        />
                        <h2 className="text-lg font-semibold">{playlist.title}</h2>
                    </div>
                ))}

                {filteredResults.length === 0 && (
                    <p className="col-span-full text-gray-400 text-center">
                        No results found for "{query}"
                    </p>
                )}
            </div>
        </div>
    );
};

export default Search;
