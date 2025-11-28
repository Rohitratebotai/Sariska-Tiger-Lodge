import TitleDesBtn from '../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn'
import Banner from '../../components/CommonComponents/banner/Banner'
// import amenitiesBg from '../../assets/image.jpg'
import BannerImg from '../../assets/property_images/img_3.jpeg'
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import img1 from '../../assets/property_images/img_4.jpeg';
import img2 from '../../assets/property_images/img_5.jpeg';
import img3 from '../../assets/property_images/img_7.jpeg';
import img4 from '../../assets/property_images/img_8.jpeg';
import img5 from '../../assets/property_images/img_2.jpeg';
import img6 from '../../assets/property_images/img_3.jpeg';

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

const Gallery = () => {
    return (
        <section className="flex flex-col gap-10 md:gap-20">
            <div>
                <Banner image={BannerImg} height="110vh" title='Gallery' />
            </div>

            <TitleDesBtn
                title="WHAT TO SEE AND DO AT SARISKA"
                description="From thrilling jungle safaris and ancient temples to serene lakes and scenic viewpoints, Sariska offers a rich blend of nature, adventure, and heritage. Explore the diverse attractions surrounding Sariska Tiger Lodge and experience the timeless charm of Rajasthan’s wilderness."
                primaryBtnText="Contact Us"
            />

            {/* slider with 2.5 view */}
            <section className="">
                <div className="relative w-full pl-10 md:pl-40 mx-auto">
                    <Swiper
                        modules={[Navigation]}
                        slidesPerView={1.5}
                        spaceBetween={24}
                        loop={true}
                        navigation={{
                            nextEl: ".custom-swiper-next",
                            prevEl: ".custom-swiper-prev",
                        }}
                        style={{ paddingBottom: "64px" }}
                        breakpoints={
                            {
                                768: {
                                    slidesPerView: 2.5,
                                    spaceBetween: 24,
                                },
                            }
                        }
                    >
                        {images.map((img, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="relative w-full h-full">
                                    {/* Image */}
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="rounded-xl w-[90vw] md:w-[80vw] h-[30vh] md:h-[60vh] object-cover"
                                    />

                                    {/* Gradient overlay directly in the container */}
                                    <div className="absolute z-10 h-[50%] bottom-0 left-0 w-full bg-gradient-to-t from-black/100 to-transparent"></div>

                                    {/* Overlay Alt Text */}
                                    <div className="absolute bottom-10 left-8 z-20 ">
                                        <span className="text-white text-2xl">{img.alt}</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}

                        {/* Navigation Buttons */}
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex gap-4 z-30">
                            <button className="custom-swiper-prev bg-gray-300 text-black shadow-lg rounded-full w-10 h-10 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M13 17l-5-5 5-5" />
                                </svg>
                            </button>
                            <button className="custom-swiper-next bg-gray-300 text-black shadow-lg rounded-full w-10 h-10 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 7l5 5-5 5" />
                                </svg>
                            </button>
                        </div>
                    </Swiper>
                </div>

            </section>

        </section>
    )
}

export default Gallery