import { FaLocationDot } from 'react-icons/fa6';
import BannerImg from '../../assets/image2.jpg'
import amenitiesBg from '../../assets/image.jpg'
import Banner from '../../components/CommonComponents/banner/Banner'
import { FaClock, FaPhoneAlt } from "react-icons/fa";

const ContactUs = () => {
    return (
        <section className='flex flex-col gap-10 md:gap-20'>
            <div>
                <Banner image={BannerImg} height="110vh" title='Contact Us' />
            </div>

            <span className='flex justify-center items-center text-xl md:text-4xl text-primary font-semibold'>Get In Touch With Us</span>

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
                                Opening Hours
                            </h3>
                            <p className="text-gray-700 text-sm mt-1">
                                MON - SUN : 11:00 AM TO 11:00 PM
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
                                sales@treesntigers.com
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
                                +91 96 8059 3593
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


        </section>
    )
}

export default ContactUs