import React from "react";

interface HeroSectionProps {
    title: string;
    description: string;
    imageSrc?: string;
    logoAlt?: string;
    primaryBtnText?: string;
    secondaryBtnText?: string;
    onPrimaryClick?: () => void;
    onSecondaryClick?: () => void;
}

const TitleDesBtn: React.FC<HeroSectionProps> = ({
    title,
    description,
    imageSrc,
    logoAlt = "Logo",
    primaryBtnText,
    secondaryBtnText,
    onPrimaryClick,
    onSecondaryClick,
}) => {
    // ✅ Error handling for required props
    if (!title || !description) {
        console.error("❌ HeroSection: Missing required 'title' or 'description' prop.");
        return (
            <div className="text-center py-10 text-red-600 font-semibold">
                Error: Missing required content for Hero Section.
            </div>
        );
    }

    return (
        <section className="max-w-6xl mx-auto px-4 py-6 md:py-16 text-center">
            {/* Title & Logo */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                <h1 className="text-4xl md:text-5xl font-bold font-montserrat text-primary">
                    {title}
                </h1>

                {imageSrc && (
                    <img
                        src={imageSrc}
                        alt={logoAlt}
                        className="h-20 md:h-24 ml-0 md:ml-4 mt-4 md:mt-0"
                    />
                )}
            </div>

            {/* Description */}
            <p className="text-base md:text-xl text-primary font-montserrat mb-10 leading-relaxed">
                {description}
            </p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-6 justify-center">
                {primaryBtnText && (
                    <button
                        onClick={onPrimaryClick}
                        className="rounded-full border-2 border-primary px-3 py-3 md:px-10 md:py-4 text-primary font-bold text-lg font-montserrat hover:bg-primary hover:text-white transition"
                    >
                        {primaryBtnText}
                    </button>
                )}

                {secondaryBtnText && (
                    <button
                        onClick={onSecondaryClick}
                        className="rounded-full bg-primary px-6 py-3 md:px-10 md:py-4 text-white font-bold text-lg font-montserrat hover:bg-[#163021] transition"
                    >
                        {secondaryBtnText}
                    </button>
                )}
            </div>
        </section>
    );
};

export default TitleDesBtn;
