import React from "react";

interface InfoSectionProps {
    title: string;
    description: string;
    buttonText?: string;
    imageSrc: string;
    imageOnRight?: boolean; // 👈 if true, swaps image and text
    bgColor?: string; // optional background color
}

const InfoSection: React.FC<InfoSectionProps> = ({
    title,
    description,
    buttonText = "Learn More",
    imageSrc,
    imageOnRight = false,
    bgColor = "bg-gray-200",
}) => {
    return (
        <section
            className={`${bgColor} flex flex-col md:flex-row ${imageOnRight ? "md:flex-row-reverse" : ""
                } w-[80%] h-auto md:h-[90vh] mx-auto items-center justify-center gap-0 md:gap-8 rounded-2xl overflow-hidden`}
        >
            {/* Image Section */}
            <div className="w-full md:w-2/3 h-full">
                <img
                    src={imageSrc}
                    alt={title}
                    className={`w-full h-[32vh] sm:h-full object-cover ${imageOnRight
                            ? " md:rounded-r-2xl"
                            : " md:rounded-l-2xl"
                        }`}
                />
            </div>

            {/* Text Section */}
            <div className="w-full md:w-1/3 flex flex-col justify-center items-center gap-4 h-full mx-auto px-6 text-center py-6">
                <h1 className="text-xl md:text-3xl font-bold font-montserrat text-primary">
                    {title}
                </h1>
                <p className="text-base md:text-xl text-primary font-montserrat leading-relaxed">
                    {description}
                </p>
                {buttonText && (
                    <a
                        href="#"
                        className="rounded-full border-2 border-primary px-10 py-3 text-primary font-bold text-lg font-montserrat hover:bg-primary hover:text-white transition"
                    >
                        {buttonText}
                    </a>
                )}
            </div>
        </section>
    );
};

export default InfoSection;
