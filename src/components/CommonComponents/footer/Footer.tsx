import Wave from "react-wavify";
import { FaFacebookF, FaInstagram, FaTripadvisor } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import logo from "../../../assets/logowhite.png";
import { Link } from 'react-router-dom';
const waveOptions = {
    height: 30,
    amplitude: 30,
    speed: 0.2,
    points: 10,
};

const Footer = () => {
    return (
        <>
            <footer className="relative flex flex-col gap-7 bg-primary text-white font-montserrat mt-40  pb-10">
                <Wave
                    fill="#254837"
                    paused={true}
                    options={waveOptions}
                    className="absolute w-full h-20 -translate-y-full"
                />
                <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-14 md:gap-10 md:items-center w-full py-10 md:py-0 px-6 md:px-16">
                    {/* Weather */}
                    <div className="flex-1 md:self-end text-center ">
                        <div className="font-semibold text-lg mb-2">Akbarpur</div>
                        <div className="flex items-center justify-center gap-3 mb-1">
                            {/* Cloud SVG */}
                            <span>
                                <svg width="48" height="32" viewBox="0 0 60 40" fill="none">
                                    <ellipse cx="30" cy="30" rx="20" ry="10" fill="#fff" />
                                    <ellipse cx="20" cy="25" rx="10" ry="10" fill="#fff" />
                                </svg>
                            </span>
                            <span className="text-3xl font-semibold">24°C</span>
                        </div>
                        <div className="text-footer-accent text-base">overcast clouds</div>
                    </div>
                    {/* Logo & Social */}
                    <div className="flex-1 flex  flex-col  gap-10 text-center ">
                        {/* logo  */}
                        <div className="w-full flex justify-center items-center pt-14">
                            <img className="h-28" src={logo} alt="Logo" />
                        </div>
                        <div className="flex flex-col justify-center gap-5">
                            <div className="font-bold text-xl ">FOLLOW US</div>
                            <div className="flex justify-center items-center  gap-6">
                                <a
                                    href="#"
                                    className="w-11 h-11 flex items-center justify-center border-2 border-white rounded-full text-lg hover:border-footer-accent transition"
                                >
                                    <FaFacebookF />
                                </a>
                                <a
                                    href="#"
                                    className="w-11 h-11 flex items-center justify-center border-2 border-white rounded-full text-lg hover:border-footer-accent transition"
                                >
                                    <FaInstagram />
                                </a>
                                <a
                                    href="#"
                                    className="w-11 h-11 flex items-center justify-center border-2 border-white rounded-full text-lg hover:border-footer-accent transition"
                                >
                                    <FaTripadvisor />
                                </a>
                            </div>
                        </div>
                    </div>
                    {/* Address & Contact */}
                    <div className="flex-1 md:self-end flex flex-col gap-4 md:text-right text-center">
                        <div className="font-bold text-xl">ADDRESS</div>
                        <div className="mb-4 text-base leading-relaxed">
                            Khasra No 1512, Talab, Tehl, Alwar.<br />
                            Rajasthan - 301410
                        </div>
                        <div className="font-bold text-xl ">CALL FOR RESERVATIONS</div>
                        <div className="flex items-center justify-center md:justify-end gap-1 font-medium text-xl">
                            {/* Phone SVG */}
                            <IoCall />
                            <span>+91 81 8881 1211</span>
                        </div>
                    </div>
                </div>
                {/* Navigation */}
                <div className="flex flex-wrap justify-center gap-8 text-lg text-white">
                    <Link to="/" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Trees N Tigers, Sariska
                    </Link>
                    <Link to="/the_lodge" className="hover:text-footer-accent cursor-pointer transition-colors">
                        The Lodge
                    </Link>
                    <Link to="/accommodation" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Accommodation
                    </Link>
                    <Link to="/offers" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Offers
                    </Link>
                    <Link to="/experiences" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Experiences
                    </Link>
                    <Link to="/dining" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Dining
                    </Link>
                    <Link to="/attractions" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Attractions
                    </Link>
                    <Link to="/gallery" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Gallery
                    </Link>
                    <Link to="/contact_us" className="hover:text-footer-accent cursor-pointer transition-colors">
                        Contact Us
                    </Link>
                </div>
                {/* Bottom */}
                <div className="border-t border-footer-accent mx-6 md:mx-16 py-4 flex flex-col md:flex-row justify-center items-center gap-6 text-footer-accent text-base">

                    <span>© 2025 Sariska Tiger Lodge. All rights reserved. Designed By <a href="https://ratebotai.com/" target="_blank">Ratebotai</a></span>
                </div>
            </footer>
        </>
    );
};

export default Footer;