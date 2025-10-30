import React from "react";

interface BannerProps {
    title?: string;
    image?: string;
    video?: string;
    height?: string; // e.g. "400px" or "60vh"
}

const Banner: React.FC<BannerProps> = ({ title, image, video, height = "700px" }) => {
    return (
        <div
            className="w-full relative flex items-center justify-center overflow-hidden"
            style={{ height }}
        >
            {video ? (
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src={video}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            ) : image ? (
                <div
                    className="absolute inset-0 w-full h-full bg-center bg-cover"
                    style={{ backgroundImage: `url(${image})` }}
                />
            ) : null}
            {title && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <h1 className="text-white text-3xl md:text-5xl font-bold  px-8 py-4 rounded">
                        {title}
                    </h1>
                </div>
            )}
        </div>
    );
};

export default Banner;