import Banner from '../../components/CommonComponents/banner/Banner'
import BannerImg from '../../assets/image.jpg'
import InfoSection from '../../components/CommonComponents/ImageInfoSection/ImageInfoSection'
import { FaBookOpen, FaAppleAlt, FaLeaf, FaUtensils } from "react-icons/fa";

type Feature = {
    icon: any;
    title: string;
};

const features: Feature[] = [
    { icon: <FaBookOpen size={40} />, title: "SPECIALISED MENU" },
    { icon: <FaAppleAlt size={40} />, title: "NUTRITIONAL VALUE" },
    { icon: <FaLeaf size={40} />, title: "SERENITY" },
    { icon: <FaUtensils size={40} />, title: "NORTH-INDIAN SPECIALITY" },
];

const Dining = () => {
    return (
        <section className='flex flex-col gap-10 md:gap-20'>
            <div>
                <Banner image={BannerImg} height="100vh" title='Our Restaurant' />
            </div>

            <section className="relative py-16  overflow-hidden">
                {/* Background bar */}
                <div className="absolute top-1/2 left-0 w-full h-1/2 bg-gray-200 -translate-y-1/2 z-0"></div>

                <div className="relative z-10 flex flex-wrap justify-center items-center gap-20 px-6">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-white w-52 h-56 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col gap-6 items-center justify-center rounded-md"
                        >
                            <div className='w-32 h-36 flex flex-col gap-2 justify-center items-center shadow-md p-3'>
                                <div className="text-green-800 ">{feature.icon}</div>
                                <h3 className="text-gray-600 text-center text-xs font-semibold tracking-wide">
                                    {feature.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Contact Us"
                imageSrc={BannerImg}
            />
        </section>
    )
}

export default Dining