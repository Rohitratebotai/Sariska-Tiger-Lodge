import { useState, useEffect } from 'react';
import img from '../../../assets/logowhite.png';
import { Link } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when clicking on a link
    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    return (
        <>
            {/* Navbar */}
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary shadow-lg' : 'bg-transparent'
                    }`}
            >
                <div className="flex w-full justify-between md:justify-center items-center py-4 md:py-2 px-6 md:px-3">
                    <div className="flex-1 flex justify-start md:justify-end items-center">
                        {/* logo */}
                        <div>
                            <img
                                src={img}
                                alt="Trees & Tigers"
                                className="h-10 md:h-20 w-auto"
                            />
                        </div>
                    </div>
                    <div className="flex-1 hidden md:flex justify-center items-center">
                        {/* Book Now Button */}
                        <div className="">
                            <button className="px-4 py-1 md:px-8 md:py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-primary text-sm transition-all duration-300 md:font-semibold tracking-wide">
                                BOOK NOW
                            </button>
                        </div>
                    </div>
                    {/* Mobile Menu Button */}
                    <div className='flex-1 md:hidden flex justify-end items-center'>
                        <button
                            className="md:hidden text-white text-2xl"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
                        </button>
                    </div>
                </div>
                <div className="hidden md:flex w-full  justify-center items-center mx-auto px-6">
                    <div className="flex items-center justify-between h-14">
                        {/* Navigation Links */}
                        <div className="hidden lg:flex items-center space-x-8 text-white font-medium">
                            <Link to="/" className="hover:text-footer-accent transition-colors">
                                Home
                            </Link>
                            <Link to="/the_lodge" className="hover:text-footer-accent transition-colors">
                                The Lodge
                            </Link>
                            <Link to="/accommodation" className="hover:text-footer-accent transition-colors">
                                Accommodation
                            </Link>
                            <Link to="/offers" className="hover:text-footer-accent transition-colors">
                                Offers
                            </Link>
                            <Link to="/experiences" className="hover:text-footer-accent transition-colors">
                                Experiences
                            </Link>
                            <Link to="/dining" className="hover:text-footer-accent transition-colors">
                                Dining
                            </Link>
                            <Link to="/attractions" className="hover:text-footer-accent transition-colors">
                                Attractions
                            </Link>
                            <Link to="/gallery" className="hover:text-footer-accent transition-colors">
                                Gallery
                            </Link>
                            <Link to="/contact_us" className="hover:text-footer-accent transition-colors">
                                Contact Us
                            </Link>
                        </div>


                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 lg:hidden ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                onClick={closeMobileMenu}
            />

            {/* Mobile Menu */}
            <div
                className={`fixed top-0 left-0 h-full w-full bg-primary z-50 transform transition-transform duration-300 lg:hidden 
                    ${mobileMenuOpen ? 'translate-x-[0vw]' : 'translate-x-[100vw]'}
                    `}
            >
                <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="flex justify-between items-center p-6 border-b border-white border-opacity-20">
                        <img src={img} alt="Trees & Tigers" className="h-12 w-auto" />
                        <button
                            className="text-white text-3xl"
                            onClick={closeMobileMenu}
                        >
                            <RxCross2 />
                        </button>
                    </div>

                    {/* Mobile Navigation Links */}
                    <div className="flex flex-col space-y-1 p-6 overflow-y-auto">
                        <Link
                            to="/"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Home
                        </Link>
                        <Link
                            to="/the_lodge"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            The Lodge
                        </Link>
                        <Link
                            to="/accommodation"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Accommodation
                        </Link>
                        <Link
                            to="/offers"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Offers
                        </Link>
                        <Link
                            to="/experiences"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Experiences
                        </Link>
                        <Link
                            to="/dining"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Dining
                        </Link>
                        <Link
                            to="/attractions"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Attractions
                        </Link>
                        <Link
                            to="/gallery"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Gallery
                        </Link>
                        <Link
                            to="/contact_us"
                            className="text-white text-lg py-3 px-4 hover:bg-white hover:bg-opacity-10 hover:text-footer-accent transition-all rounded"
                            onClick={closeMobileMenu}
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile Book Now Button */}
                    <div className="p-6 border-t border-white border-opacity-20 mt-auto">
                        <button className="w-full px-6 py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-primary transition-all duration-300 font-semibold tracking-wide">
                            BOOK NOW
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;