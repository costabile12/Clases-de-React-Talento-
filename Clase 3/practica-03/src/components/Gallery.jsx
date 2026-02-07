import React from "react";

export const Gallery = () => {
    
    const images = [
        "https://picsum.photos/200/300?1",
        "https://picsum.photos/200/300?2",
        "https://picsum.photos/200/300?3",
    ]
    
    return (
        <section className="flex gap-2.5 justify-center mt-5">
            {images.map((src, index) => (
                <img className="w-40 h-40" src={src} alt={`Image ${index +1}`} key={index} />
            ))}

        </section>
    );
};