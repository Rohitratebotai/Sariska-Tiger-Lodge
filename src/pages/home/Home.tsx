import Banner from "../../components/CommonComponents/banner/Banner";
import bannerImg from '../../assets/property_images/img_9.jpeg';
import amenitiesBg from '../../assets/property_images/img_6.jpeg';
import img1 from '../../assets/property_images/img_4.jpeg';
import img2 from '../../assets/property_images/img_5.jpeg';
import img3 from '../../assets/property_images/img_7.jpeg';
import img4 from '../../assets/property_images/img_8.jpeg';
import img5 from '../../assets/property_images/img_2.jpeg';
import img6 from '../../assets/property_images/img_3.jpeg';


import { GiCampfire, GiPawPrint, GiJeep, GiMeal, GiWaveSurfer } from "react-icons/gi";
import { GiForestCamp, GiBinoculars, GiKnifeFork } from 'react-icons/gi';

import { FaHiking, FaArrowLeft, FaArrowRight, FaClock, FaPhoneAlt } from "react-icons/fa";
import { Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Swiper as SwiperType } from 'swiper';
import Homepage_Testimonial from "././HomePage_Testimonial";
import { FaLocationDot } from "react-icons/fa6";
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn";
import InfoSection from "../../components/CommonComponents/ImageInfoSection/ImageInfoSection";
import { IoLogoWhatsapp } from "react-icons/io";

interface SlideData {
    id: number;
    image: string;
    title: string;
    description: string;
}

//  wild tail slider data 
const slides: SlideData[] = [
    {
        id: 1,
        image: img1,
        title: "TIMELESS WEDDINGS",
        description:
            "Celebrate love amidst nature’s embrace — a perfect blend of elegance, intimacy, and scenic beauty for your dream wedding in Karjat.",
    },
    {
        id: 2,
        image: img2,
        title: "BLISSFUL GETAWAYS",
        description:
            "Escape the city chaos and immerse yourself in serene landscapes, cozy stays, and soulful moments at Vrindaa Retreat.",
    },
    {
        id: 3,
        image: img3,
        title: "DAYCATIONS & RETREATS",
        description:
            "Whether it’s a quick day-out with friends or a rejuvenating wellness retreat, Vrindaa offers experiences that refresh your body and mind.",
    },
    {
        id: 4,
        image: img4,
        title: "FAMILY CELEBRATIONS",
        description:
            "From birthdays to anniversaries, our spacious retreat with gardens, pool, and open-air spaces is perfect for hosting cherished family moments.",
    },
    {
        id: 5,
        image: img5,
        title: "GROUP ESCAPES",
        description:
            "Reconnect with your favorite people — enjoy cricket matches, bonfire nights, and chef-crafted meals under the stars.",
    },
    {
        id: 6,
        image: img6,
        title: "CORPORATE RETREATS",
        description:
            "A refreshing venue for team outings and offsites — where productivity meets peace in the lap of nature.",
    },
];

const amenities = [
    {
        icon: <GiCampfire className="w-16 h-16 mx-auto mb-2" />,
        label: "BONFIRE"
    },
    {
        icon: <GiPawPrint className="w-16 h-16 mx-auto mb-2" />,
        label: "PET-FRIENDLY"
    },
    {
        icon: <FaHiking className="w-16 h-16 mx-auto mb-2" />,
        label: "NATURE WALKS"
    },
    {
        icon: <GiJeep className="w-16 h-16 mx-auto mb-2" />,
        label: "JUNGLE SAFARI"
    },
    {
        icon: <GiMeal className="w-16 h-16 mx-auto mb-2" />,
        label: "CULINARY DELIGHTS"
    },
    {
        icon: <GiWaveSurfer className="w-16 h-16 mx-auto mb-2" />,
        label: "SWIMMING POOL"
    },
];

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

const parallaxamenities = [
    { icon: GiCampfire, label: 'BONFIRE', sublabel: '' },
    { icon: GiForestCamp, label: 'NATURE', sublabel: 'WALKS' },
    { icon: GiBinoculars, label: 'BIRD', sublabel: 'WATCHING' },
    { icon: GiJeep, label: 'JUNGLE', sublabel: 'SAFARI' },
    { icon: GiKnifeFork, label: 'CULINARY', sublabel: 'DELIGHTS' },
    { icon: GiWaveSurfer, label: 'SWIMMING', sublabel: 'POOL' }
];

const Home = () => {
    const [sliderIndex, setSliderIndex] = useState(0);
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

    // Update navigation when swiper instance is set
    useEffect(() => {
        if (swiperInstance) {
            swiperInstance.navigation.init();
            swiperInstance.navigation.update();
        }
    }, [swiperInstance]);

    return (
        <section className="flex flex-col gap-14">
            <a
                className="fixed z-50 bg-white rounded-full right-6 bottom-28 text-5xl text-green-500"
                href="https://wa.me/8188811211"
                target="_blank"
                rel="noopener noreferrer"
            >
                <IoLogoWhatsapp />
            </a>
            <div>
                <Banner image={bannerImg} height="100vh" />
            </div>

            {/* ✅ Replaced static text with reusable TitleDesBtn */}
            <TitleDesBtn
                title="EXPLORE NATURE’S MAJESTY AT SARISKA TIGER LODGE"
                description="Nestled at the foothills of the Aravalli Range and surrounded by lush greenery, tranquil landscapes, and serene lily ponds, Sariska Tiger Lodge offers an exclusive wilderness retreat for families and friends. Located just 2 hours from Jaipur and 4 hours from Delhi, our charming cottage-style stay brings you closer to nature, wildlife, and the raw beauty of Sariska..."
                imageSrc="/src/assets/logo.png"
                primaryBtnText="LEARN MORE"
                secondaryBtnText="BOOK NOW"
                onPrimaryClick={() => alert('Learn More')}
                onSecondaryClick={() => alert('Book Now')}
            />

            {/* Backgorund Amenities Section */}
            <div
                className="relative rounded-2xl overflow-y-hidden px-10 md:px-20  shadow-lg w-[90vw] md:w-[80vw] mx-auto"
                style={{
                    backgroundImage: `url(${amenitiesBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "580px",
                }}
            >
                {/* Transparent Patch */}
                <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-primary/80 flex flex-col justify-center">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-8 px-8 py-12 text-white">
                        {amenities.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center">
                                {item.icon}
                                <span className="mt-2 text-xl font-semibold tracking-widest text-center">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* For rounded corners on overlay */}
                <div className="absolute inset-0 pointer-events-none rounded-2xl border-2 border-transparent"></div>
            </div>

            {/* ✅ Accommodation Section */}
            <TitleDesBtn
                title="ACCOMMODATION"
                description="Spread across lush green landscapes near the Aravalli ranges, every cottage at Sariska Tiger Lodge is designed to offer peace, comfort, and a close connection with nature. Enjoy spacious interiors, scenic views, and modern amenities — perfect for family getaways, romantic escapes, or a tranquil retreat with friends."
                primaryBtnText="VIEW ALL STAYS"
                secondaryBtnText="BOOK NOW"
            />

            {/* slider with 2.5 view */}
            <section className="">
                <div className="relative w-full pl-10 md:pl-40 mx-auto">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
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
                                        className="rounded-xl w-[80vw] h-[40vh] md:h-[60vh] object-cover"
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

            {/* ✅ Experiences Section */}
            <TitleDesBtn
                title="EXPERIENCES"
                description="At Sariska Tiger Lodge, we curate immersive and memorable experiences inspired by the wilderness around us. From guided nature walks and jungle safaris to peaceful moments by the lily ponds, every experience is thoughtfully crafted to match your interests and enhance your stay in the heart of nature."
                primaryBtnText="LEARN MORE"
            />

            {/* parallax amenities section */}
            <div style={{ backgroundImage: `url(${bannerImg})`, backgroundSize: 'cover', backgroundPosition: 'bottom' }} className="w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
                        {parallaxamenities.map((amenity, index) => {
                            const Icon = amenity.icon;
                            return (
                                <div
                                    key={index}
                                    className="flex flex-col items-center justify-center text-white group cursor-pointer transition-transform duration-300 hover:scale-110"
                                >
                                    <div className="mb-3 p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300">
                                        <Icon className="w-12 h-12" />
                                    </div>
                                    <div className="text-center">
                                        <div className="text-sm font-semibold tracking-wider leading-tight">
                                            {amenity.label}
                                        </div>
                                        {amenity.sublabel && (
                                            <div className="text-sm font-semibold tracking-wider leading-tight">
                                                {amenity.sublabel}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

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
                        onSlideChange={(swiper) => {
                            setSliderIndex(swiper.realIndex);
                        }}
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
                        <div className="absolute right-[10%] -translate-x-1/2 bottom-20 flex gap-4 z-30">
                            <button className="custom-swiper-prev bg-gray-300 text-black shadow-lg rounded-full w-10 h-10 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M13 17l-5-5 5-5" />
                                </svg>
                            </button>
                            <div className="flex items-center justify-center gap-1">
                                <span className="text-white text-2xl">{sliderIndex + 1}</span>
                                <span className="text-3xl text-white">/</span>
                                <span className="text-white text-2xl">{images.length}</span>
                            </div>

                            <button className="custom-swiper-next bg-gray-300 text-black shadow-lg rounded-full w-10 h-10 flex items-center justify-center  hover:bg-gray-400/80 transition">
                                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 7l5 5-5 5" />
                                </svg>
                            </button>
                        </div>
                    </Swiper>
                </div>

            </section>

            {/* Image / Dinning */}
            {/* Image on Left */}
            <InfoSection
                title="Dining"
                description="Indulge in a wholesome dining experience at Sariska Tiger Lodge, where every meal is crafted with fresh ingredients and authentic flavours. Enjoy regional Rajasthani cuisine along with a selection of Indian and continental dishes, all prepared with care by our dedicated culinary team to complement your stay in the wilderness."
                buttonText="Learn More"
                imageSrc={bannerImg}
            />

            {/* Gallery  */}
            <Link to="/gallery" className="group my-8 md:my-14 relative flex justify-center items-center w-[80%] mx-auto h-[40vh] md:h-[90vh]  rounded-2xl cursor-pointer">
                <img className="rounded-2xl h-full w-full object-cover" src={amenitiesBg} alt="Gallery Image" />
                <span className=" absolute z-10 inset-0 flex items-center justify-center text-white text-4xl uppercase font-semibold">Gallery </span>
                <span className="absolute bg-black z-0 inset-0 rounded-2xl opacity-10 group-hover:opacity-30 transition"></span>
            </Link>

            {/* Map Section */}
            <section className="flex flex-col md:flex-row w-full my-14 px-8 md:px-28 md:mx-auto items-center justify-center gap-5 md:gap-14 rounded-2xl h-[300px] md:h-[500px]">
                {/* left section */}
                <div className="w-full md:w-1/3 bg-gray-200 flex flex-col justify-center items-center rounded-2xl gap-4 py-5 h-full mx-auto px-4 text-center">
                    <div className="flex flex-col md:flex-row items-center justify-center ">
                        <h1 className="text-xl md:text-3xl font-bold font-montserrat text-primary">
                            ATTRACTIVE SPOTS
                        </h1>
                    </div>
                    <p className="text-base md:text-xl text-primary font-montserrat leading-relaxed">
                        Discover the best of Sariska with a variety of scenic and cultural attractions located close to Sariska Tiger Lodge. From ancient temples and wildlife spots to panoramic viewpoints and serene natural trails, each location offers a unique glimpse into the charm and heritage of the region.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center">
                        <a
                            href="#"
                            className="rounded-full border-2 border-primary px-4 md:px-10 py-1 md:py-4 text-primary font-bold text-base md:text-lg font-montserrat hover:bg-primary hover:text-white transition"
                        >
                            Learn More
                        </a>
                    </div>
                </div>

                {/* right section */}
                <div className="w-full md:w-2/3 h-full">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509949!2d144.9537353153165!3d-37.81627997975157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11f5b5%3A0x5045675218ceed30!2sSariska%20Tiger%20Reserve!5e0!3m2!1sen!2sin!4v1633038400000!5m2!1sen!2sin"
                        className="w-full h-full border-0 rounded-2xl"
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>
            </section>

            {/* wild tail slider  */}
            <section className="relative py-10 lg:py-20 flex justify-center items-center overflow-hidden">
                <div className=" h-fit  w-[90vw] lg:w-[120vw] ">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        slidesPerView={1}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        onSwiper={(swiper) => {
                            setSwiperInstance(swiper);
                        }}
                        navigation={{
                            nextEl: '.custom-next-button',
                            prevEl: '.custom-prev-button',
                        }}
                        breakpoints={{
                            640: { slidesPerView: 1, spaceBetween: 20 },
                            1024: { slidesPerView: 3, spaceBetween: 30 },
                        }}
                        className="px-16"
                    >
                        {slides.map(({ id, image, title }) => (
                            <SwiperSlide key={id} className="group">
                                <div className="w-full h-[55vh] lg:h-[80vh] rounded">
                                    <div className="relative h-[45vh] lg:h-[65vh] w-full rounded">
                                        <img
                                            src={image}
                                            alt={title}
                                            className="w-full h-full object-cover transition-transform duration-500"
                                        />
                                        <div className="absolute right-0 bottom-0 w-4/5 bg-white text-gray-500 p-6 font-thin shadow-xl translate-y-1/2">
                                            <h3 className="text-xl font-thin tracking-wide">{title}</h3>
                                            <button className="inline-flex items-center gap-1 font-medium">
                                                MORE
                                                {/* <span className="material-symbols-outlined text-sm">chevron_right</span> */}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    {/* Custom navigation buttons */}
                    <div className="absolute top-[42%] left-6 lg:left-4 custom-prev-button z-10  w-10 h-10 lg:w-14 lg:h-14 bg-white/70 hover:bg-white rounded-full !text-gray-800 after:!text-sm transition-all duration-200  flex items-center justify-center cursor-pointer">
                        <span className='w-10 h-10 lg:w-14  lg:h-14 material-symbols-outlined rounded-full flex items-center justify-center'>
                            <FaArrowLeft />
                        </span>
                    </div>
                    <div className="absolute top-[42%] right-6 lg:right-4 custom-next-button z-10 w-10 h-10 lg:w-14 lg:h-14 bg-white/70 hover:bg-white rounded-full !text-gray-800 after:!text-sm transition-all duration-200 flex items-center justify-center cursor-pointer">
                        <span className='w-10 h-10 lg:w-14  lg:h-14 material-symbols-outlined rounded-full flex items-center justify-center'>
                            <FaArrowRight />
                        </span>
                    </div>
                </div>
            </section>

            {/* Testimonial  */}
            <Homepage_Testimonial />

            <section className="relative w-[100%] border-b-[2px] flex flex-col md:flex-row pb-8 px-4 md:px-20 overflow-hidden">
                {/* Left Info Section */}
                <div className="md:absolute right-[10%] top-[10%] flex flex-col justify-between gap-10 p-6 md:w-1/2">

                    {/* Check-in & Check-out */}
                    <div className="flex items-start gap-4 bg-gray-100 p-4 rounded-lg">
                        <div className="bg-green-900 text-white p-3 rounded-full">
                            <FaClock size={22} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg uppercase tracking-wide text-gray-800">
                                Check-In & Check-Out Timings
                            </h3>
                            <p className="text-gray-700 text-sm mt-1">
                                At 02:00 PM & At 11:00 AM
                            </p>
                        </div>
                    </div>

                    {/* Reach Us */}
                    <div className="flex items-start gap-4 bg-gray-100 p-4 rounded-lg">
                        <div className="bg-green-900 text-white p-3 rounded-full">
                            <FaLocationDot size={22} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg text-gray-800">Reach Us</h3>
                            <p className="text-green-800 text-sm mt-1">
                                sgmprojectsinc@gmail.com
                            </p>
                        </div>
                    </div>

                    {/* Call Us */}
                    <div className="flex items-start gap-4 bg-gray-100 p-4 rounded-lg">
                        <div className="bg-green-900 text-white p-3 rounded-full">
                            <FaPhoneAlt size={20} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg text-gray-800">Call Us</h3>
                            <p className="text-gray-700 text-sm mt-1">
                                +91 81 8881 1211 (Sariska)
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Image Section */}
                <div className="md:w-1/2 h-64 md:h-auto">
                    <img
                        src={amenitiesBg}
                        alt="Resort view"
                        className="w-full h-full object-cover rounded-2xl"
                    />
                </div>
            </section>

        </section >
    );
};

export default Home;