import { Link, useLocation } from "react-router-dom";
import { BookOpen, GraduationCap, Trophy, LayoutDashboard } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
    const location = useLocation();

    // 🌟 Fungsi dinamis untuk menentukan gaya aktif
    const linkClass = (path) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${location.pathname === path
            ? "bg-indigo-600 text-white shadow-md"
            : "text-gray-800 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-indigo-800/40 hover:text-indigo-700 dark:hover:text-white"
        }`;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-500">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
                {/* 🔰 Logo */}
                <Link
                    to="/"
                    className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-80 transition-opacity"
                >
                    Belajar Hiragana🎌
                </Link>

                {/* 🔗 Menu Navigasi */}
                <div className="flex gap-2 sm:gap-3">
                    <Link to="/" className={linkClass("/")}>
                        <LayoutDashboard size={18} />
                        <span className="hidden sm:inline">Dashboard</span>
                    </Link>

                    <Link to="/belajar" className={linkClass("/belajar")}>
                        <BookOpen size={18} />
                        <span className="hidden sm:inline">Belajar</span>
                    </Link>

                    <Link to="/kuis" className={linkClass("/kuis")}>
                        <GraduationCap size={18} />
                        <span className="hidden sm:inline">Kuis</span>
                    </Link>

                    <Link to="/leaderboard" className={linkClass("/leaderboard")}>
                        <Trophy size={18} />
                        <span className="hidden sm:inline">Leaderboard</span>
                    </Link>
                </div>

                {/* 🌗 Tombol Dark Mode */}
                <DarkModeToggle />
            </div>
        </nav>
    );
}
