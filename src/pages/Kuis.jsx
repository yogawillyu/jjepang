export default function Kuis() {
    return (
        <div className="text-center p-10 fade-in">
            <h2 className="text-3xl font-semibold text-red-600 dark:text-red-400 mb-4">
                Mode Kuis Hiragana 🧠
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
                Jawab pertanyaan dengan benar dan lihat skor kamu di leaderboard!
            </p>

            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 w-96 mx-auto">
                <p className="text-5xl text-red-600 dark:text-red-400 mb-4">き</p>
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl">
                    Lihat Jawaban
                </button>
            </div>
        </div>
    );
}
