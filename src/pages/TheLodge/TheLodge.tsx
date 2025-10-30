import Banner from "../../components/CommonComponents/banner/Banner"
import bannerImg from "../../assets/image.jpg"
import amenitiesBg from '../../assets/bannerImage.jpg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const images = [
    { src: bannerImg, alt: "Banner Image" },
    { src: amenitiesBg, alt: "Amenities Background" },
    { src: bannerImg, alt: "Banner Image" },
    { src: amenitiesBg, alt: "Amenities Background" },
    { src: bannerImg, alt: "Banner Image" },
    { src: amenitiesBg, alt: "Amenities Background" },
    { src: bannerImg, alt: "Banner Image" },
    { src: amenitiesBg, alt: "Amenities Background" },
];

const TheLodge = () => {
    return (
        <section className="">
            <div>
                <Banner image={bannerImg} height="80vh" />
            </div>

            <TitleDesBtn
                title="The Stay"
                description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi iure modi repudiandae deleniti natus? Impedit tenetur dicta fugit atque sint molestiae, labore repudiandae possimus modi ex minima ab tempore dolore!..."
                imageSrc="/src/assets/logo.png"
                secondaryBtnText="BOOK NOW"
                onPrimaryClick={() => alert('Learn More')}
                onSecondaryClick={() => alert('Book Now')}
            />

            {/* slider section with 1 image view*/}
            <section className="">
                <div className="relative w-full px-8 md:px-20 py-20 mx-auto">
                    <Swiper
                        modules={[Navigation]}
                        slidesPerView={1}
                        spaceBetween={24}
                        loop={true}
                        navigation={{
                            nextEl: ".custom-swiper-next",
                            prevEl: ".custom-swiper-prev",
                        }}
                        className="pb-16"
                        style={{ paddingBottom: "64px" }}
                    >
                        {images.map((img, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="relative w-full h-full">
                                    {/* Image */}
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="rounded-xl w-[100%] h-[50vh] md:h-[80vh] object-cover"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}

                        {/* Navigation Buttons */}
                        <div className="absolute md:top-[45%] justify-end md:justify-between w-full flex gap-4 z-30">
                            <button className="custom-swiper-prev bg-gray-300 text-black shadow-lg rounded-full w-14 h-14 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M13 17l-5-5 5-5" />
                                </svg>
                            </button>

                            <button className="custom-swiper-next bg-gray-300 text-black shadow-lg rounded-full w-14 h-14 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 7l5 5-5 5" />
                                </svg>
                            </button>
                        </div>
                    </Swiper>
                </div>
            </section>

            <div className="px-4 md:px-20 max-w-7xl mx-auto flex justify-center text-left">
                <div className="text-primary font-montserrat leading-relaxed text-lg md:text-xl space-y-6">
                    <p>
                        20 luxurious accommodations in three different styles of experiencing the
                        wilderness. 13 Cottages with open courtyards offering privacy. 1 family
                        suite with a private pool offering the ultimate private experience and can
                        accommodate up to six adults. 5 Safari tents with private decks offer an
                        enchanting experience in the wilderness.
                    </p>

                    <p>
                        The absence of neighbouring lodges or thoroughfare creates an ideal setting
                        for a peaceful and reflective time of relaxation and rejuvenation. We also
                        offer our cherished guests guided nature walks, bird-watching experiences,
                        and exquisite dinners with bonfires in the lap of nature.
                    </p>

                    <div>
                        <h3 className="font-bold uppercase text-base md:text-lg mb-3">
                            Basic Amenities of the Lodge:
                        </h3>
                        <ul className="space-y-2 list-none text-base md:text-lg">
                            <li>There is a swimming pool in the main camp.</li>
                            <li>Activity area in the Main Camp.</li>
                            <li>There is a television in the accommodations at the camp.</li>
                            <li>
                                Depending upon area coverage, there is a mobile phone signal.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default TheLodge