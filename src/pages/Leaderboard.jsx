export default function Leaderboard() {
    const data = [
        { name: "Yuki", score: 98, time: "45s" },
        { name: "Kenji", score: 90, time: "52s" },
        { name: "Sora", score: 85, time: "60s" },
    ];

    return (
        <div className="text-center p-10 fade-in">
            <h2 className="text-3xl font-semibold text-red-600 dark:text-red-400 mb-4">
                Leaderboard 🏆
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
                Siapa yang tercepat dan paling akurat dalam mengenali Hiragana?
            </p>

            <table className="mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg w-96 text-left">
                <thead className="bg-red-500 dark:bg-red-600 text-white">
                    <tr>
                        <th className="py-2 px-4 rounded-tl-lg">#</th>
                        <th className="py-2 px-4">Nama</th>
                        <th className="py-2 px-4">Skor</th>
                        <th className="py-2 px-4 rounded-tr-lg">Waktu</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((player, index) => (
                        <tr
                            key={player.name}
                            className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                        >
                            <td className="py-2 px-4 text-gray-800 dark:text-gray-200">{index + 1}</td>
                            <td className="py-2 px-4 text-gray-800 dark:text-gray-200">{player.name}</td>
                            <td className="py-2 px-4 text-gray-800 dark:text-gray-200">{player.score}</td>
                            <td className="py-2 px-4 text-gray-800 dark:text-gray-200">{player.time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
