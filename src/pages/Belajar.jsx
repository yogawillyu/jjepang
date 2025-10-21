import React, { useState } from "react";
import { hiragana } from "../data/hiragana";
import "../index.css";
import CardFlip from "../components/CardFlip";
import Button from "../components/Button";
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from "lucide-react";

// import sound effect
import flipSoundFile from "../assets/sounds/flip.mp3";
import slideSoundFile from "../assets/sounds/slide.mp3";

const Belajar = () => {
    const [index, setIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [direction, setDirection] = useState("next");
    const [animationClass, setAnimationClass] = useState("");
    const [soundOn, setSoundOn] = useState(true);

    const flipSound = new Audio(flipSoundFile);
    const slideSound = new Audio(slideSoundFile);

    const playSound = (type) => {
        if (!soundOn) return;
        const sound = type === "flip" ? flipSound : slideSound;
        sound.currentTime = 0;
        sound.volume = 0.4;
        sound.play();
    };

    const handleChange = (dir) => {
        setDirection(dir);
        setIsFlipped(false);
        playSound("slide");

        const exitAnim = dir === "next" ? "slide-out-right" : "slide-out-left";
        const enterAnim = dir === "next" ? "slide-in-left" : "slide-in-right";

        setAnimationClass(exitAnim);

        setTimeout(() => {
            setIndex((prev) =>
                dir === "next"
                    ? (prev + 1) % hiragana.length
                    : (prev - 1 + hiragana.length) % hiragana.length
            );
            setAnimationClass(enterAnim);
        }, 350);

        setTimeout(() => setAnimationClass(""), 900);
    };

    const toggleFlip = () => {
        playSound("flip");
        setIsFlipped(!isFlipped);
    };

    return (
        <div className="pt-24 min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-950 dark:to-gray-900 transition-colors duration-500 overflow-hidden">
            <h1 className="text-4xl sm:text-5xl font-semibold mb-8 text-indigo-600 dark:text-indigo-400">
                Huruf Hiragana
            </h1>

            {/* Card Wrapper */}
            <div key={index} className={`transform-gpu ${animationClass}`}>
                <CardFlip
                    char={hiragana[index].kana || hiragana[index].char}
                    romaji={hiragana[index].romaji}
                    isFlipped={isFlipped}
                    onClick={toggleFlip}
                />
            </div>

            {/* Controls */}
            <div className="flex gap-4 mt-8 items-center">
                <Button
                    onClick={() => handleChange("prev")}
                    className="flex items-center gap-2 px-6 py-3 text-lg"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Sebelumnya</span>
                </Button>

                <Button
                    onClick={() => handleChange("next")}
                    className="flex items-center gap-2 px-6 py-3 text-lg"
                >
                    <span>Berikutnya</span>
                    <ArrowRight className="w-5 h-5" />
                </Button>

                {/* Toggle sound */}
                <button
                    onClick={() => setSoundOn(!soundOn)}
                    className="ml-3 text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition"
                >
                    {soundOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
                </button>
            </div>

            <p className="mt-6 text-gray-600 dark:text-gray-400 text-sm">
                Klik kartu untuk membalik. Total huruf: {hiragana.length}.
            </p>
        </div>
    );
};

export default Belajar;
