import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function DarkModeToggle() {
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 relative flex items-center justify-center w-10 h-10 rounded-full 
                 bg-gray-100 dark:bg-gray-800 shadow-inner 
                 hover:shadow-md hover:scale-105 
                 transition-all duration-300 ease-out"
            aria-label="Toggle dark mode"
        >
            <span
                className={`absolute transition-all duration-500 ease-in-out transform ${darkMode ? "opacity-0 scale-50 rotate-90" : "opacity-100 scale-100 rotate-0"
                    }`}
            >
                <Moon size={22} className="text-gray-700 dark:text-gray-300" />
            </span>

            <span
                className={`absolute transition-all duration-500 ease-in-out transform ${darkMode ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90"
                    }`}
            >
                <Sun size={22} className="text-yellow-500" />
            </span>
        </button>
    );
}
