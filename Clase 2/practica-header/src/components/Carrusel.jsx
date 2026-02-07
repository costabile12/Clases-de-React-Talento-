import React, { useState } from "react";

export const Carrusel = () => {
    const imagesRandom = [
        "https://picsum.photos/800/300?random=1",
        "https://picsum.photos/800/300?random=2",
        "https://picsum.photos/800/300?random=3",
        "https://picsum.photos/800/300?random=4",
        "https://picsum.photos/800/300?random=5",
    ];

    const [current, setCurrent] = useState(0);

    const goToPrev = () => {
        setCurrent((prev) => (prev === 0 ? imagesRandom.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrent((prev) => (prev === imagesRandom.length - 1 ? 0 : prev + 1));
    };

    const goToSlide = (idx) => setCurrent(idx);

    return (
        <div className="relative w-full mt-4">
            <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
                <img
                    src={imagesRandom[current]}
                    className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
                    alt={`Slide ${current + 1}`}
                />
            </div>
            <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
                {imagesRandom.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        className={`w-3 h-3 rounded-full ${current === idx ? "bg-indigo-500" : "bg-white"}`}
                        aria-current={current === idx}
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => goToSlide(idx)}
                    ></button>
                ))}
            </div>
            <button
                type="button"
                className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={goToPrev}
            >
                {/* Flecha Izquierda */}
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none">
                    <svg className="w-4 h-4 text-white" aria-hidden="true" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4"/>
                    </svg>
                    <span className="sr-only">Previous</span>
                </span>
            </button>
            <button
                type="button"
                className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={goToNext}
            >
                {/* Flecha Derecha */}
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white group-focus:outline-none">
                    <svg className="w-4 h-4 text-white" aria-hidden="true" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                    </svg>
                    <span className="sr-only">Next</span>
                </span>
            </button>
        </div>
    );
}