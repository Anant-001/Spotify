import playlistData from "../data/playlists";

const Section = ({ title, items }) => (
    <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="bg-zinc-800 hover:bg-zinc-700 transition rounded-lg p-4 cursor-pointer"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-40 object-cover rounded-md mb-3"
                    />
                    <h3 className="text-md font-semibold">{item.title}</h3>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
            ))}
        </div>
    </div>
);

const Home = () => {
    return (
        <div className="p-6 text-white bg-neutral-900 min-h-screen w-full">
            <h1 className="text-3xl font-bold mb-6">Good Evening</h1>

            <Section title="Trending Now" items={playlistData.trending} />
            <Section title="New Releases" items={playlistData.newReleases} />
            <Section title="For You" items={playlistData.recommended} />
        </div>
    );
};

export default Home;
