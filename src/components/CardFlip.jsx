export default function CardFlip({ char, romaji, isFlipped, onClick }) {
    return (
        <div
            className={`card w-80 h-96 sm:w-96 sm:h-[28rem] cursor-pointer fade-in ${isFlipped ? "flip" : ""
                }`}
            onClick={onClick}
        >
            <div
                className={`card-inner transition-transform duration-[900ms] ease-[cubic-bezier(0.4,0.2,0.2,1)] ${isFlipped ? "rotate-y-180 scale-[1.08]" : "scale-100"
                    }`}
            >

                {/* Front - Huruf Hiragana */}
                <div className="card-front flex flex-col items-center justify-center backface-hidden">
                    <span className="text-[8rem] sm:text-[10rem] font-semibold text-gray-800 dark:text-gray-100 transition-all duration-500 ease-out">
                        {char}
                    </span>

                </div>

                {/* Back - Romaji */}
                <div className="card-back flex flex-col items-center justify-center backface-hidden rotate-y-180">
                    <span
                        className="
                            text-[8rem] sm:text-[8rem]
                            uppercase tracking-widest font-bold
                            text-primary-dark dark:text-white
                            drop-shadow-[0_2px_8px_rgba(99,102,241,0.4)]
                            dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]
                            transition-all duration-500
                        "
                    >
                        {romaji}
                    </span>
                </div>
            </div>
        </div>
    );
}
