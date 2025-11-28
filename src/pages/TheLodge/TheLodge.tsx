import Banner from "../../components/CommonComponents/banner/Banner"
import bannerImg from "../../assets/property_images/img_12.jpeg"
// import amenitiesBg from '../../assets/bannerImage.jpg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"
import img1 from '../../assets/property_images/img_10.jpeg';
import img2 from '../../assets/property_images/img_2.jpeg';
import img3 from '../../assets/property_images/img_1.jpeg';
import img4 from '../../assets/property_images/img_12.jpeg';
import img5 from '../../assets/property_images/img_9.jpeg';
import img6 from '../../assets/property_images/img_3.jpeg';

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const images = [
    { src: img1, alt: "Banner Image" },
    { src: img2, alt: "Amenities Background" },
    { src: img3, alt: "Banner Image" },
    { src: img4, alt: "Amenities Background" },
    { src: img5, alt: "Banner Image" },
    { src: img6, alt: "Amenities Background" },
    { src: img5, alt: "Banner Image" },
    { src: img6, alt: "Amenities Background" },
];

const TheLodge = () => {
    return (
        <section className="">
            <div>
                <Banner image={bannerImg} height="80vh" />
            </div>

            <TitleDesBtn
                title="The Stay"
                description="Experience comfort, nature, and serenity at Sariska Tiger Lodge. Our thoughtfully designed cottages offer spacious interiors, warm earthy tones, and beautiful views of the surrounding Aravalli landscapes. Whether you're here for adventure, relaxation, or quality time with loved ones, your stay promises peace, privacy, and an authentic wilderness charm..."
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
                        Sariska Tiger Lodge offers a collection of thoughtfully designed stays, blending comfort with the raw beauty of the wilderness. Our accommodation includes 13 spacious cottages with private courtyards, 1 exclusive family suite featuring a private pool ideal for up to six adults, and 5 safari tents with private decks that deliver an intimate and immersive jungle experience.
                    </p>

                    <p>
                        With no neighbouring lodges or external disturbances, the property ensures complete tranquillity—perfect for unwinding, reconnecting with nature, and enjoying uninterrupted relaxation. Guests can also indulge in guided nature walks, bird-watching trails, and alfresco dinners with bonfires under the starlit Sariska sky.
                    </p>

                    <div>
                        <h3 className="font-bold uppercase text-base md:text-lg mb-3">
                            Basic Amenities of the Lodge:
                        </h3>
                        <ul className="space-y-2 list-none text-base md:text-lg">
                            <li>Swimming pool available at the main lodge.</li>
                            <li>Dedicated activity and recreation area.</li>
                            <li>Television provided in select accommodations.</li>
                            <li>Mobile network availability varies based on coverage in the area.</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4 justify-center items-start">
                        <h3 className="font-bold uppercase text-base md:text-lg mb-3">
                            Basic Amenities of the Lodge:
                        </h3>
                        <ul className="space-y-2 list-none text-base md:text-lg">
                            <li>Well-maintained swimming pool at the main lodge for a refreshing retreat.</li>
                            <li>Spacious activity and recreation area equipped for indoor games and leisure.</li>
                            <li>Comfortable seating areas across the property for relaxation and reading.</li>
                            <li>Televisions available in select cottages for entertainment.</li>
                            <li>Complimentary Wi-Fi access in common areas (network strength may vary).</li>
                            <li>Reliable mobile network in most zones, subject to area coverage.</li>
                            <li>24/7 power backup ensuring uninterrupted comfort throughout your stay.</li>
                            <li>Clean and hygienic washrooms with hot & cold water facilities.</li>
                            <li>In-house dining serving freshly prepared meals throughout the day.</li>
                            <li>Ample parking space within the lodge premises.</li>
                        </ul>
                    </div>
                </div>
            </div>


        </section>
    )
}

export default TheLodge