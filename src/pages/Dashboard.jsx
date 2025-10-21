import { BookOpen, PlayCircle, Trophy } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 fade-in">
            {/* Judul */}
            <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-14 animate-slide-up">
                Selamat Datang di{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                    Website Kami 🎌
                </span>
            </h1>

            {/* Deskripsi */}
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-100">
                Kuasai huruf Hiragana dengan cara yang menyenangkan.
                Pilih menu di atas untuk mulai belajar atau mencoba kuis interaktif!
            </p>

            {/* Ilustrasi */}
            <div className="mt-10 flex flex-col items-center animate-slide-up delay-200">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 p-10 rounded-full shadow-glow animate-bounce-slow">
                    <BookOpen className="w-20 h-20 text-indigo-600 dark:text-indigo-400" />
                </div>

                {/* Tombol Aksi */}
                <div className="flex flex-wrap justify-center gap-6 mt-12">
                    <Link
                        to="/belajar"
                        className="btn flex items-center gap-2 text-lg shadow-md hover:shadow-glow transition"
                    >
                        <PlayCircle className="w-5 h-5" />
                        Mulai Belajar
                    </Link>

                    <Link
                        to="/kuis"
                        className="btn flex items-center gap-2 text-lg shadow-md hover:shadow-glow transition"
                    >
                        <Trophy className="w-5 h-5" />
                        Coba Kuis
                    </Link>
                </div>
            </div>
        </div>
    );
}
